#!/usr/bin/env node

import { cp, mkdir, readFile, realpath, rename, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { publishLibraryGuides } from './library-guides.mjs';
import {
  loadRegistry,
  assertSafeRelativePath,
  pathIsDirectory,
  pathIsFile,
  projectNamespaceRoot,
  readManifest,
} from './docs-lib.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const registryFile = path.join(repoRoot, 'docs-sources.json');

function parseArgs(argv) {
  const options = { project: null, source: null, all: false, importProject: false };
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--all') {
      options.all = true;
    } else if (argument === '--import') {
      options.importProject = true;
    } else if (argument === '--project') {
      options.project = argv[++index];
    } else if (argument === '--source') {
      options.source = argv[++index];
    } else {
      throw new Error(`Unknown argument: ${argument}`);
    }
  }
  return options;
}

function readGit(sourceRoot, args, fallback = '') {
  try {
    return execFileSync('git', ['-C', sourceRoot, ...args], { encoding: 'utf8' }).trim();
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

async function validateSource(project, sourceRoot) {
  if (!await pathIsFile(path.join(sourceRoot, 'README.md')) || !await pathIsDirectory(path.join(sourceRoot, 'docs'))) {
    throw new Error(`Documentation source ${sourceRoot} must contain README.md and docs/.`);
  }
  if (project.adapter === 'manifest') {
    const manifest = await readManifest(path.join(sourceRoot, 'docs', 'plugin-docs.yml'));
    if (manifest.id !== project.id) {
      throw new Error(`Source manifest id ${manifest.id} does not match registry project ${project.id}.`);
    }
    if (manifest.category !== project.category) {
      throw new Error(`Source manifest category ${manifest.category} does not match registry category ${project.category}.`);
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

async function syncProject(project, explicitSource = null) {
  const envSource = project.id === 'cmi-api' ? process.env.PRIVATE_DOCS_SOURCE : null;
  const sourceRoot = path.resolve(explicitSource ?? envSource ?? path.join(repoRoot, project.defaultSource));
  const manifest = await validateSource(project, sourceRoot);

  const docsRoot = path.join(sourceRoot, 'docs');
  const publicDocsExclusions = await loadPublicDocsExcludes(sourceRoot);
  validateRequiredPrivateDocs(project, publicDocsExclusions);
  const projectDocsRoot = path.join(repoRoot, 'project-docs');
  const targetRoot = projectNamespaceRoot(repoRoot, project.id);
  const stagingRoot = path.join(projectDocsRoot, `.${project.id}.sync-${process.pid}`);
  await mkdir(projectDocsRoot, { recursive: true });
  await rm(stagingRoot, { recursive: true, force: true });
  await mkdir(stagingRoot, { recursive: true });

  try {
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
      if (!await pathIsFile(publicReadme)) {
        throw new Error(`Public README is missing for ${project.id}: ${publicReadme}`);
      }
      await cp(publicReadme, path.join(stagingRoot, 'README.md'));
      await cp(docsRoot, path.join(stagingRoot, 'docs'), {
        recursive: true,
        filter: (source) => !source.endsWith('.DS_Store')
          && !isExcludedDoc(source, docsRoot, publicDocsExclusions),
      });
    }

    for (const requiredPrivateDoc of project.requiredPrivateDocs ?? []) {
      const guardedTarget = path.join(stagingRoot, 'docs', requiredPrivateDoc);
      if (await pathIsFile(guardedTarget) || await pathIsDirectory(guardedTarget)) {
        throw new Error(`Private documentation escaped the sync policy for ${project.id}: docs/${requiredPrivateDoc}`);
      }
    }

    const sourceCommit = readGit(sourceRoot, ['rev-parse', '--short', 'HEAD'], 'unknown');
    const sourceState = readGit(sourceRoot, ['status', '--porcelain']) ? 'local changes present at sync time' : 'clean';
    const exclusionSummary = publicDocsExclusions.length > 0
      ? publicDocsExclusions.map((entry) => `\`docs/${entry}\``).join(', ')
      : 'none';
    const requiredExclusionSummary = (project.requiredPrivateDocs ?? []).length > 0
      ? project.requiredPrivateDocs.map((entry) => `\`docs/${entry}\``).join(', ')
      : 'none';
    const readmeSource = project.id === 'cmi-api' ? 'public-docs/README.md' : manifest?.public_readme
      ? `docs/${assertSafeRelativePath(manifest.public_readme, `${project.id} public_readme`)}`
      : 'README.md';
    const coverage = project.id === 'cmi-api'
      ? '- Copied files: reviewed public guides and selected sections only\n- Required private exclusions checked: ' + project.requiredPrivateDocs.length
      : `- Copied files: public \`README.md\` and \`docs/\`\n- Source-declared private docs exclusions: ${exclusionSummary}\n- Public-repository required private docs exclusions: ${requiredExclusionSummary}`;
    await writeFile(
      path.join(stagingRoot, 'SYNCED_FROM.md'),
      `# Synced Source\n\nThis namespace is a public documentation-only copy from the source project registered as \`${project.id}\`.\n\n- Project: \`${project.name}\`\n- Project id: \`${project.id}\`\n- Source repository: \`${project.repository ?? 'not published'}\`\n- Source commit: \`${sourceCommit}\`\n- Source state: \`${sourceState}\`\n- Public README source: \`${readmeSource}\`\n${coverage}\n- Excluded on purpose: source code, jars, servers, databases, task logs, and internal checklists\n\nOnly \`project-docs/${project.id}/\` is replaced when this source is synchronized. Other project namespaces remain untouched.\n`,
    );

    await rm(targetRoot, { recursive: true, force: true });
    await rename(stagingRoot, targetRoot);
  } catch (error) {
    await rm(stagingRoot, { recursive: true, force: true });
    throw error;
  }

  console.log(`Synced ${project.id} from ${sourceRoot} into project-docs/${project.id}/`);
}

async function importProject(registry, sourceOption) {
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
    await syncProject(registeredSource, sourceRoot);
    console.log(`Updated registered ${registeredSource.id} source without changing its adapter or category.`);
    return;
  }
  const manifest = await readManifest(path.join(sourceRoot, 'docs', 'plugin-docs.yml'));
  if (manifest.category !== 'custom-server-plugin') {
    throw new Error('Imported source projects must use category: custom-server-plugin. Curated third-party features belong in catalog/other-server-features/.');
  }
  const existing = registry.projects.find((project) => project.id === manifest.id);
  const project = {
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
  await syncProject(project, sourceRoot);
  await writeFile(registryFile, `${JSON.stringify(registry, null, 2)}\n`);
  console.log(`${existing ? 'Updated' : 'Registered'} ${manifest.id} in docs-sources.json.`);
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const registry = await loadRegistry(repoRoot);

  if (options.importProject) {
    if (options.all || options.project) {
      throw new Error('--import cannot be combined with --all or --project.');
    }
    await importProject(registry, options.source);
    return;
  }

  if (options.all) {
    if (options.project || options.source) {
      throw new Error('--all cannot be combined with --project or --source.');
    }
    for (const project of registry.projects) {
      await syncProject(project);
    }
    return;
  }

  const projectId = options.project ?? 'cmi-api';
  const project = registry.projects.find((entry) => entry.id === projectId);
  if (!project) {
    throw new Error(`Unknown project id ${projectId}. Import it first or add it to docs-sources.json.`);
  }
  await syncProject(project, options.source);
}

main().catch((error) => {
  console.error(`ERROR: ${error.stack || error.message}`);
  process.exit(1);
});
