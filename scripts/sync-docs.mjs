#!/usr/bin/env node

import { cp, lstat, mkdir, mkdtemp, readFile, realpath, rename, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { fileChanges, previewSite } from './sync-preview.mjs';
import { publishLibraryGuides } from './library-guides.mjs';
import { publishSelectedFiles } from './standalone-guides.mjs';
import {
  loadAdditionalEntries,
  loadRegistry,
  assertSafeRelativePath,
  pathIsDirectory,
  pathIsFile,
  projectNamespaceRoot,
  readManifest,
} from './docs-lib.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function readGit(sourceRoot, args, fallback = '') {
  try {
    return execFileSync('git', ['--no-optional-locks', '-C', sourceRoot, ...args], { encoding: 'utf8', stdio: 'pipe' }).trim();
  } catch {
    return fallback;
  }
}

function repositoryFromRemote(sourceRoot) {
  const remote = readGit(sourceRoot, ['remote', 'get-url', 'origin']);
  const match = remote.match(/github\.com[/:]([^/]+\/[^/]+?)(?:\.git)?$/i);
  return match?.[1] ?? null;
}

function portableSourcePath(sourceRoot) {
  const sibling = path.join(path.dirname(repoRoot), path.basename(sourceRoot));
  return path.relative(repoRoot, sibling).replaceAll(path.sep, '/');
}

async function sourceManifest(sourceRoot) {
  const file = path.join(sourceRoot, 'docs', 'plugin-docs.yml');
  if (await realpath(file) !== file) throw new Error('Review symbolic link at docs/plugin-docs.yml');
  return readManifest(file);
}

async function validateSource(project, sourceRoot) {
  if (!await pathIsFile(path.join(sourceRoot, 'README.md')) || !await pathIsDirectory(path.join(sourceRoot, 'docs'))) {
    throw new Error(`Documentation source ${sourceRoot} must contain README.md and docs/.`);
  }
  if (project.adapter === 'manifest') {
    const manifest = await sourceManifest(sourceRoot);
    if (manifest.id !== project.id) {
      throw new Error(`Source manifest id ${manifest.id} does not match registry project ${project.id}.`);
    }
    if (manifest.category !== project.category) {
      throw new Error(`Source manifest category ${manifest.category} does not match registry category ${project.category}.`);
    }
    if (!await pathIsFile(path.join(sourceRoot, 'docs', manifest.player_guide))) {
      throw new Error(`Player guide is missing for ${project.id}: ${manifest.player_guide}`);
    }
    return manifest;
  }
  return null;
}

async function loadPublicDocsExcludes(sourceRoot) {
  const policyFile = path.join(sourceRoot, '.public-docs-excludes');
  if (!await pathIsFile(policyFile)) {
    return [];
  }

  const entries = [];
  for (const line of (await readFile(policyFile, 'utf8')).split(/\r?\n/)) {
    const value = line.trim();
    if (!value || value.startsWith('#')) {
      continue;
    }

    const portable = value.replaceAll('\\', '/');
    const normalized = path.posix.normalize(portable).replace(/^\.\/+/, '').replace(/\/+$/, '');
    if (
      path.posix.isAbsolute(portable)
      || !normalized
      || normalized === '.'
      || normalized === '..'
      || normalized.startsWith('../')
    ) {
      throw new Error(`Invalid public docs exclusion "${value}" in ${policyFile}. Paths must stay inside docs/.`);
    }
    entries.push(normalized);
  }
  return [...new Set(entries)].sort();
}

function isExcludedDoc(source, docsRoot, exclusions) {
  const relative = path.relative(docsRoot, source).replaceAll(path.sep, '/');
  if (!relative || relative.startsWith('../') || path.isAbsolute(relative)) {
    return false;
  }
  return exclusions.some((entry) => relative === entry || relative.startsWith(`${entry}/`));
}

function exclusionCovers(required, declared) {
  return required === declared || required.startsWith(`${declared}/`);
}

function validateRequiredPrivateDocs(project, declaredExclusions) {
  const required = project.requiredPrivateDocs ?? [];
  const missing = required.filter((entry) => !declaredExclusions.some(
    (declared) => exclusionCovers(entry, declared),
  ));
  if (missing.length > 0) {
    throw new Error(
      `Source ${project.id} must declare these public-doc exclusions in .public-docs-excludes: ${missing.join(', ')}`,
    );
  }
}

function sourcePath(project, explicitSource) {
  const envSource = project.id === 'cmi-api' ? process.env.PRIVATE_DOCS_SOURCE : null;
  return path.resolve(explicitSource ?? envSource ?? path.join(repoRoot, project.defaultSource));
}

async function stageProject(project, source, workspace) {
  const stagingRoot = projectNamespaceRoot(workspace, project.id);
  const sourceRoot = await realpath(source);
  const manifest = await validateSource(project, sourceRoot);

  const docsRoot = path.join(sourceRoot, 'docs');
  const publicDocsExclusions = await loadPublicDocsExcludes(sourceRoot);
  validateRequiredPrivateDocs(project, publicDocsExclusions);
  await mkdir(stagingRoot, { recursive: true });

  if (project.id === 'cmi-api') {
    await publishLibraryGuides(sourceRoot, stagingRoot, publicDocsExclusions);
    for (const required of [
      'README.md', 'plugins/README.md', 'player-navigation.md', 'features.md',
      'commands.md', 'permissions.md', 'placeholders.md',
    ]) {
      if (!await pathIsFile(path.join(stagingRoot, 'docs', required))) {
        throw new Error(`Library selection is missing docs/${required}`);
      }
    }
  } else {
    const publicReadme = manifest?.public_readme
      ? path.join(docsRoot, assertSafeRelativePath(manifest.public_readme, `${project.id} public_readme`))
      : path.join(sourceRoot, 'README.md');
    if (isExcludedDoc(publicReadme, docsRoot, publicDocsExclusions)) {
      throw new Error(`Public README is excluded by the source policy for ${project.id}.`);
    }
    if (!await pathIsFile(publicReadme)) {
      throw new Error(`Public README is missing for ${project.id}: ${publicReadme}`);
    }
    if (await realpath(publicReadme) !== publicReadme) {
      throw new Error(`Review symbolic link in public README for ${project.id}.`);
    }
    if (project.publicFiles !== undefined) {
      await publishSelectedFiles(project, manifest, sourceRoot, stagingRoot, publicReadme, publicDocsExclusions);
    } else {
      await cp(publicReadme, path.join(stagingRoot, 'README.md'));
      await cp(docsRoot, path.join(stagingRoot, 'docs'), {
        recursive: true,
        filter: async (source) => {
          if (source.endsWith('.DS_Store') || isExcludedDoc(source, docsRoot, publicDocsExclusions)) return false;
          if ((await lstat(source)).isSymbolicLink()) {
            throw new Error(`Review symbolic link at ${path.relative(sourceRoot, source)}`);
          }
          return true;
        },
      });
    }
    // Validate the selected files after exclusions, before replacing the current mirror.
    await loadAdditionalEntries(workspace, { projects: [project] });
  }

  for (const requiredPrivateDoc of project.requiredPrivateDocs ?? []) {
    const guardedTarget = path.join(stagingRoot, 'docs', requiredPrivateDoc);
    if (await pathIsFile(guardedTarget) || await pathIsDirectory(guardedTarget)) {
      throw new Error(`Private documentation escaped the sync policy for ${project.id}: docs/${requiredPrivateDoc}`);
    }
  }

  const sourceCommit = readGit(sourceRoot, ['rev-parse', '--short', 'HEAD'], 'unknown');
  const gitStatus = readGit(sourceRoot, ['status', '--porcelain'], null);
  const sourceState = gitStatus === null ? 'Git status unavailable'
    : gitStatus ? 'local changes present at sync time' : 'clean';
  const exclusionSummary = publicDocsExclusions.length > 0
    ? publicDocsExclusions.map((entry) => `\`docs/${entry}\``).join(', ')
    : 'none';
  const requiredExclusionSummary = (project.requiredPrivateDocs ?? []).length > 0
    ? project.requiredPrivateDocs.map((entry) => `\`docs/${entry}\``).join(', ')
    : 'none';
  const readmeSource = project.id === 'cmi-api' ? 'public-docs/README.md' : manifest?.public_readme
    ? `docs/${assertSafeRelativePath(manifest.public_readme, `${project.id} public_readme`)}`
    : 'README.md';
  const coverage = project.id === 'cmi-api' || project.publicFiles
    ? '- Copied files: reviewed public guides and selected sections only\n- Required private exclusions checked: ' + (project.requiredPrivateDocs?.length ?? 0)
    : `- Copied files: public \`README.md\` and \`docs/\`\n- Source-declared private docs exclusions: ${exclusionSummary}\n- Public-repository required private docs exclusions: ${requiredExclusionSummary}`;
  await writeFile(
    path.join(stagingRoot, 'SYNCED_FROM.md'),
    `# Synced Source\n\nThis namespace is a public documentation-only copy from the source project registered as \`${project.id}\`.\n\n- Project: \`${project.name}\`\n- Project id: \`${project.id}\`\n- Source repository: \`${project.repository ?? 'not published'}\`\n- Source commit: \`${sourceCommit}\`\n- Source state: \`${sourceState}\`\n- Public README source: \`${readmeSource}\`\n${coverage}\n- Excluded on purpose: source code, jars, servers, databases, task logs, and internal checklists\n\nOnly \`project-docs/${project.id}/\` is replaced when this source is synchronized. Other project namespaces remain untouched.\n`,
  );
  return { sourceCommit, sourceState };
}

async function syncProject(outputRoot, project, explicitSource = null, staged = null) {
  const sourceRoot = sourcePath(project, explicitSource);
  const projectDocsRoot = path.join(outputRoot, 'project-docs');
  const targetRoot = projectNamespaceRoot(outputRoot, project.id);
  await mkdir(projectDocsRoot, { recursive: true });
  const workspace = await mkdtemp(path.join(projectDocsRoot, `.${project.id}.sync-`));
  const incoming = projectNamespaceRoot(workspace, project.id);

  try {
    if (staged) await cp(staged, incoming, { recursive: true });
    else await stageProject(project, sourceRoot, workspace);
    await rm(targetRoot, { recursive: true, force: true });
    await rename(incoming, targetRoot);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }

  if (outputRoot !== repoRoot) console.log(`Previewing ${project.id}.`);
  else console.log(`Synced ${project.id} from ${sourceRoot} into project-docs/${project.id}/`);
}

async function importProject(outputRoot, registry, sourceOption) {
  if (!sourceOption) {
    throw new Error('--import requires --source /path/to/project.');
  }
  const sourceRoot = path.resolve(sourceOption);
  const canonicalSourceRoot = await realpath(sourceRoot);
  let registeredSource = null;
  for (const project of registry.projects.filter((entry) => entry.adapter !== 'manifest')) {
    try {
      if (await realpath(path.resolve(repoRoot, project.defaultSource)) === canonicalSourceRoot) {
        registeredSource = project;
        break;
      }
    } catch {
      // A registered source may not be checked out on this machine.
    }
  }
  if (registeredSource) {
    await syncProject(outputRoot, registeredSource, sourceRoot);
    if (outputRoot === repoRoot) {
      console.log(`Updated registered ${registeredSource.id} source without changing its adapter or category.`);
    }
    return;
  }
  const manifest = await sourceManifest(canonicalSourceRoot);
  if (manifest.category !== 'custom-server-plugin') {
    throw new Error('Imported source projects must use category: custom-server-plugin. Curated third-party features belong in catalog/other-server-features/.');
  }
  const existing = registry.projects.find((project) => project.id === manifest.id);
  const project = {
    // Keep registry-owned protections, including requiredPrivateDocs, on refresh.
    ...existing,
    id: manifest.id,
    name: manifest.name,
    category: manifest.category,
    adapter: 'manifest',
    repository: manifest.repository ?? repositoryFromRemote(sourceRoot) ?? 'not-published',
    defaultSource: portableSourcePath(sourceRoot),
  };
  if (existing && existing.adapter !== 'manifest') {
    throw new Error(`Project id ${manifest.id} is reserved by adapter ${existing.adapter}.`);
  }
  registry.projects = registry.projects.filter((entry) => entry.id !== manifest.id);
  registry.projects.push(project);
  registry.projects.sort((left, right) => left.id.localeCompare(right.id));
  await syncProject(outputRoot, project, sourceRoot);
  await writeFile(path.join(outputRoot, 'docs-sources.json'), `${JSON.stringify(registry, null, 2)}\n`);
  if (outputRoot === repoRoot) {
    console.log(`${existing ? 'Updated' : 'Registered'} ${manifest.id} in docs-sources.json.`);
  }
}

async function scanSources(outputRoot, projects, options) {
  const scratch = await mkdtemp(path.join(os.tmpdir(), 'docs-status-'));
  try {
    const available = [];
    const invalid = [];
    let missing = 0;
    for (const project of projects) {
      const source = sourcePath(project);
      if (!await pathIsDirectory(source)) {
        missing += 1;
        console.log(`${project.id}  missing  ${project.defaultSource}`);
        continue;
      }
      const staged = projectNamespaceRoot(scratch, project.id);
      let revision;
      try {
        revision = await stageProject(project, source, scratch);
      } catch (error) {
        console.error(`${project.id}  invalid  ${error.message}`);
        invalid.push(project.id);
        continue;
      }
      const mirror = projectNamespaceRoot(repoRoot, project.id);
      const marker = path.join(mirror, 'SYNCED_FROM.md');
      const synced = await pathIsFile(marker)
        ? (await readFile(marker, 'utf8')).match(/Source commit: `([^`]+)`/)?.[1] : null;
      const changes = (await fileChanges(mirror, staged)).filter(item => item !== '~ SYNCED_FROM.md');
      available.push({ project, staged, changed: changes.length > 0 });
      const status = changes.length ? `changed (${changes.length} file${changes.length === 1 ? '' : 's'})` : 'current';
      console.log(`${project.id}  ${status}  synced ${synced ?? 'unknown'}, source ${revision.sourceCommit} (${revision.sourceState})`);
    }
    const changed = available.filter(item => item.changed);
    const current = available.length - changed.length;
    console.log(`\n${changed.length} changed, ${current} current, ${missing} missing, ${invalid.length} invalid.`);
    if (changed.length && (options.status || invalid.length || (options.all && missing))) {
      console.log(`Preview one changed project with npm run docs:preview -- --project ${changed[0].project.id}`);
    }
    if (invalid.length) throw new Error(`Fix invalid sources before bulk sync: ${invalid.join(', ')}.`);
    if (options.status) return false;
    if (options.all && missing) throw new Error('--all requires every registered source checkout.');
    const selected = options.all ? available : changed;
    if (!selected.length) {
      console.log('No documentation changes in available sources.');
      return false;
    }
    for (const { project, staged } of selected) await syncProject(outputRoot, project, null, staged);
    return true;
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}

async function run(options, outputRoot) {
  const registry = await loadRegistry(repoRoot);
  const bulkModes = [options.status, options.changed, options.all].filter(Boolean);
  if (bulkModes.length) {
    if (bulkModes.length > 1 || options.import || options.project || options.source) {
      throw new Error('Use --status, --changed, or --all separately from other source selections.');
    }
    if (options.status && (options.generate || options.preview)) throw new Error('--status is read-only. Use it alone.');
    if (!await scanSources(outputRoot, registry.projects, options)) return;
  } else if (options.import) {
    if (options.project) throw new Error('--import cannot be combined with --project.');
    await importProject(outputRoot, registry, options.source);
  } else {
    const projectId = options.project ?? 'cmi-api';
    const project = registry.projects.find((entry) => entry.id === projectId);
    if (!project) {
      throw new Error(`Unknown project id ${projectId}. Import it first or add it to docs-sources.json.`);
    }
    await syncProject(outputRoot, project, options.source);
  }
  if (options.generate || options.changed || options.preview) {
    execFileSync(process.execPath, ['scripts/generate-site-content.mjs'], { cwd: outputRoot, stdio: 'inherit' });
  }
}

async function main() {
  const { values: options } = parseArgs({
    options: {
      project: { type: 'string' },
      source: { type: 'string' },
      import: { type: 'boolean' },
      all: { type: 'boolean' },
      status: { type: 'boolean' },
      changed: { type: 'boolean' },
      generate: { type: 'boolean' },
      preview: { type: 'boolean' },
      'dry-run': { type: 'boolean' },
    },
  });
  options.preview ||= options['dry-run'];
  if (!options.preview) return run(options, repoRoot);

  if (!options.project && !options.all && !options.import && !options.changed) {
    if (options.source) options.import = true;
    else options.changed = true;
  }
  await previewSite(repoRoot, outputRoot => run(options, outputRoot));
}

main().catch((error) => {
  console.error(`ERROR: ${error.message}`);
  process.exit(1);
});
