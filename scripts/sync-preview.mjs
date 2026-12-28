import { cp, lstat, mkdtemp, readFile, readdir, rm, symlink } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { pathIsDirectory, pathIsFile } from './docs-lib.mjs';

async function filesUnder(root) {
  if (!await pathIsDirectory(root)) return [];
  const entries = await readdir(root, { withFileTypes: true, recursive: true });
  return entries.filter(entry => !entry.isDirectory())
    .map(entry => path.relative(root, path.join(entry.parentPath, entry.name)));
}

export async function fileChanges(before, after) {
  const oldFiles = new Set(await filesUnder(before));
  const newFiles = new Set(await filesUnder(after));
  const changes = [];
  for (const file of [...new Set([...oldFiles, ...newFiles])].sort()) {
    if (!oldFiles.has(file)) changes.push(`+ ${file}`);
    else if (!newFiles.has(file)) changes.push(`- ${file}`);
    else if (!(await readFile(path.join(before, file))).equals(await readFile(path.join(after, file)))) {
      changes.push(`~ ${file}`);
    }
  }
  return changes;
}

async function commandsUnder(root) {
  const file = path.join(root, 'public', 'commands.json');
  if (!await pathIsFile(file)) return new Map();
  const { commands } = JSON.parse(await readFile(file, 'utf8'));
  return new Map(commands.map(row => [JSON.stringify([row.guide, row.command]), row]));
}

async function commandChanges(repo, temp) {
  const before = await commandsUnder(repo);
  const after = await commandsUnder(temp);
  const changes = [];
  for (const key of new Set([...before.keys(), ...after.keys()])) {
    const oldRow = before.get(key);
    const newRow = after.get(key);
    if (isDeepStrictEqual(oldRow, newRow)) continue;
    const { command, feature } = newRow ?? oldRow;
    const action = !oldRow ? '+' : !newRow ? '-' : '~';
    changes.push(`${action} ${command} (${feature})`);
  }
  return changes;
}

function report(label, changes) {
  console.log(`\n${label} (${changes.length})`);
  for (const line of changes) console.log(line);
}

export async function previewSite(repo, sync) {
  const temp = await mkdtemp(path.join(os.tmpdir(), 'docs-preview-'));
  try {
    console.log('Preview in a temporary copy. Your checkout will stay unchanged.');
    for (const name of ['scripts', 'src/lib', 'src/content/docs', 'project-docs', 'catalog', 'public', 'docs-sources.json']) {
      await cp(path.join(repo, name), path.join(temp, name), {
        recursive: true,
        filter: async source => {
          if ((await lstat(source)).isSymbolicLink()) {
            throw new Error(`Review symbolic link at ${path.relative(repo, source)}`);
          }
          return true;
        },
      });
    }
    await symlink(path.join(repo, 'node_modules'), path.join(temp, 'node_modules'), 'dir');
    await sync(temp);
    execFileSync(process.execPath, ['scripts/validate-docs.mjs'], { cwd: temp, stdio: 'inherit' });
    console.log('Preview  + added, ~ changed, - removed');
    if (await readFile(path.join(repo, 'docs-sources.json'), 'utf8') !== await readFile(path.join(temp, 'docs-sources.json'), 'utf8')) {
      console.log('~ docs-sources.json');
    }
    for (const [label, dir] of [['Source files', 'project-docs'], ['Pages', 'src/content/docs'], ['Public assets', 'public']]) {
      report(label, await fileChanges(path.join(repo, dir), path.join(temp, dir)));
    }
    report('Player commands', await commandChanges(repo, temp));
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}
