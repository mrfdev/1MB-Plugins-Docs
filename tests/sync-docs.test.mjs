import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const original = fileURLToPath(new URL('../', import.meta.url));

async function fixture(t, { site = false } = {}) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'docs-sync-'));
  t.after(() => rm(root, { force: true, recursive: true }));
  const repo = path.join(root, 'site');
  for (const dir of ['scripts', 'src/lib']) {
    await cp(path.join(original, dir), path.join(repo, dir), { recursive: true });
  }
  await symlink(path.join(original, 'node_modules'), path.join(repo, 'node_modules'), 'dir');
  const source = path.join(root, 'ShopChest');
  const mirror = path.join(repo, 'project-docs', 'shopchest');
  await cp(path.join(original, 'project-docs', 'shopchest'), mirror, { recursive: true });
  await cp(mirror, source, { recursive: true });
  await writeFile(path.join(source, '.public-docs-excludes'), 'agents\nadr\n');
  const registry = path.join(repo, 'docs-sources.json');
  const projects = JSON.parse(await readFile(path.join(original, 'docs-sources.json'))).projects;
  if (site) {
    for (const dir of ['src/content/docs', 'public', 'catalog', 'project-docs']) {
      await cp(path.join(original, dir), path.join(repo, dir), { recursive: true });
    }
    await cp(path.join(repo, 'project-docs', '1mb-shopgui-plus'), path.join(root, '1MB-ShopGuiPlus'), { recursive: true });
  }
  await writeFile(registry, JSON.stringify({ schemaVersion: 1, projects: site ? projects : projects.filter(p => p.id === 'shopchest') }));
  const env = { ...process.env };
  delete env.PRIVATE_DOCS_SOURCE;
  const run = (...args) => spawnSync(process.execPath, ['scripts/sync-docs.mjs', ...args], {
    cwd: repo, encoding: 'utf8', env,
  });
  return { repo, source, mirror, registry, run };
}

test('re-import preserves mandatory exclusions and rejects a weakened policy before replacing a mirror', async t => {
  const { run, source, mirror, registry } = await fixture(t);
  const refresh = () => run('--import', '--source', source);
  const result = refresh();
  assert.equal(result.status, 0, result.stderr);
  const saved = await readFile(registry, 'utf8');
  assert.deepEqual(JSON.parse(saved).projects[0].requiredPrivateDocs, ['adr', 'agents']);

  const before = await readFile(path.join(mirror, 'README.md'), 'utf8');
  await writeFile(path.join(source, 'README.md'), 'Unpublished replacement');
  await writeFile(path.join(source, '.public-docs-excludes'), 'adr\n');
  const rejected = refresh();
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /must declare.*agents/);
  assert.equal(await readFile(registry, 'utf8'), saved);
  assert.equal(await readFile(path.join(mirror, 'README.md'), 'utf8'), before);
});

test('a public README cannot select a document covered by private exclusions', async t => {
  const { run, source } = await fixture(t);
  const manifest = path.join(source, 'docs', 'plugin-docs.yml');
  await writeFile(manifest, await readFile(manifest, 'utf8') + '\npublic_readme: agents/notes.md\n');
  await mkdir(path.join(source, 'docs', 'agents'));
  await writeFile(path.join(source, 'docs', 'agents', 'notes.md'), 'Private workflow');
  const rejected = run('--project', 'shopchest');
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /README.*excluded/);
});

test('standalone imports reject symbolic links into private docs', async t => {
  const { run, source } = await fixture(t);
  const docs = path.join(source, 'docs');
  await mkdir(path.join(docs, 'agents'));
  await writeFile(path.join(docs, 'agents', 'notes.md'), 'Private workflow');
  await symlink('agents/notes.md', path.join(docs, 'notes.md'));
  const rejected = run('--project', 'shopchest');
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /symbolic link/);
});

test('status compares publishable files, including uncommitted changes, without refreshing mirrors', async t => {
  const { run, source, mirror, registry } = await fixture(t);
  const config = JSON.parse(await readFile(registry));
  config.projects.push({ ...config.projects[0], id: 'absent', defaultSource: '../absent' });
  await writeFile(registry, JSON.stringify(config));
  await mkdir(path.join(source, 'docs', 'agents'));
  await writeFile(path.join(source, 'docs', 'agents', 'ignored.md'), 'Private workflow');
  const before = run('--status');
  assert.equal(before.status, 0, before.stderr);
  assert.match(before.stdout, /shopchest\s+current/);
  assert.match(before.stdout, /source unknown \(Git status unavailable\)/);
  assert.match(before.stdout, /absent\s+missing/);

  const readme = path.join(mirror, 'README.md');
  const originalReadme = await readFile(readme, 'utf8');
  await writeFile(path.join(source, 'README.md'), 'Local edit');
  const after = run('--status');
  assert.equal(after.status, 0, after.stderr);
  assert.match(after.stdout, /shopchest\s+changed/);
  assert.equal(await readFile(readme, 'utf8'), originalReadme);
});

test('changed sync regenerates guides, skips missing sources and leaves current namespaces intact', async t => {
  const { run, source, repo } = await fixture(t, { site: true });
  const other = path.join(repo, 'project-docs', '1mb-shopgui-plus', 'SYNCED_FROM.md');
  const untouched = await readFile(other, 'utf8');
  const guide = path.join(source, 'docs', 'player-guide.md');
  await writeFile(guide, await readFile(guide, 'utf8') + '\nA new ShopChest tip.\n');
  const result = run('--changed');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Synced shopchest/);
  assert.match(result.stdout, /cmi-api\s+missing/);
  assert.equal(await readFile(other, 'utf8'), untouched);
  assert.match(await readFile(path.join(repo, 'src/content/docs/player-guides/custom-server-plugins/shopchest/index.md'), 'utf8'), /A new ShopChest tip/);
  const repeated = run('--changed');
  assert.equal(repeated.status, 0, repeated.stderr);
  assert.match(repeated.stdout, /No documentation changes/);
});

test('import preview shows changed files and pages and leaves the working copy alone', async t => {
  const { run, source, repo, registry, mirror } = await fixture(t, { site: true });
  const guide = path.join(source, 'docs', 'player-guide.md');
  const page = path.join(repo, 'src/content/docs/player-guides/custom-server-plugins/shopchest/index.md');
  const watched = [registry, page, path.join(mirror, 'docs', 'player-guide.md'), path.join(mirror, 'SYNCED_FROM.md')];
  const snapshot = () => Promise.all(watched.map(file => readFile(file, 'utf8')));
  const before = await snapshot();
  await writeFile(guide, await readFile(guide, 'utf8') + '\nA preview tip.\n');
  const result = run('--import', '--source', source, '--preview');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Previewing shopchest/);
  assert.doesNotMatch(result.stdout, /Synced shopchest|Updated shopchest/);
  assert.match(result.stdout, /~ shopchest\/docs\/player-guide.md/);
  assert.match(result.stdout, /~ player-guides\/custom-server-plugins\/shopchest\/index.md/);
  assert.deepEqual(await snapshot(), before);
});

test('invalid sources are identified and block changed sync before any earlier mirror is replaced', async t => {
  const { run, source, repo, registry, mirror } = await fixture(t);
  const config = JSON.parse(await readFile(registry));
  config.projects.push(
    { ...config.projects[0], id: 'mismatch', defaultSource: '../ShopChest' },
    { ...config.projects[0], id: 'missing-plugin', defaultSource: '../absent' },
  );
  await writeFile(registry, JSON.stringify(config));
  const before = await readFile(path.join(mirror, 'README.md'), 'utf8');
  await writeFile(path.join(source, 'README.md'), 'Pending changes');
  const rejected = run('--changed');
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /mismatch\s+invalid.*does not match/);
  assert.match(rejected.stdout, /missing-plugin\s+missing/);
  assert.match(rejected.stdout, /1 changed, 0 current, 1 missing, 1 invalid/);
  assert.match(rejected.stdout, /npm run docs:preview -- --project shopchest/);
  assert.equal(await readFile(path.join(repo, 'project-docs', 'shopchest', 'README.md'), 'utf8'), before);
});

test('default preview lists player command additions and removals without changing the published catalogue', async t => {
  const { run, source, repo } = await fixture(t, { site: true });
  const baseline = run('--project', 'shopchest', '--generate');
  assert.equal(baseline.status, 0, baseline.stderr);
  const catalogue = path.join(repo, 'public', 'commands.json');
  const originalCommands = await readFile(catalogue, 'utf8');
  const guide = path.join(source, 'docs', 'player-guide.md');
  await writeFile(guide, (await readFile(guide, 'utf8')).replaceAll('/shops limits', '/shops offers'));
  const result = run('--preview');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /\+ \/shops offers /);
  assert.match(result.stdout, /- \/shops limits /);
  assert.equal(await readFile(catalogue, 'utf8'), originalCommands);
});

test('changed sync refuses an incomplete source before touching the published guide', async t => {
  const { run, source, mirror } = await fixture(t);
  const mirroredGuide = path.join(mirror, 'docs', 'player-guide.md');
  const before = await readFile(mirroredGuide, 'utf8');
  await rm(path.join(source, 'docs', 'player-guide.md'));
  const rejected = run('--changed');
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /shopchest\s+invalid.*Player guide is missing/);
  assert.equal(await readFile(mirroredGuide, 'utf8'), before);
});

test('all-source sync requires every checkout before replacing the first mirror', async t => {
  const { run, source, mirror, registry } = await fixture(t);
  const config = JSON.parse(await readFile(registry));
  config.projects.push({ ...config.projects[0], id: 'absent', defaultSource: '../absent' });
  await writeFile(registry, JSON.stringify(config));
  const readme = path.join(mirror, 'README.md');
  const before = await readFile(readme, 'utf8');
  await writeFile(path.join(source, 'README.md'), 'Pending changes');
  const result = run('--all');
  assert.notEqual(result.status, 0);
  assert.equal(await readFile(readme, 'utf8'), before);
});
