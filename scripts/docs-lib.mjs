import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import yaml from 'js-yaml';
import {
  validateMarketplaceSnapshotPair,
} from '../src/lib/shopchest-marketplace-snapshot.mjs';

export const CATEGORY_DEFINITIONS = Object.freeze({
  'one-more-block-feature': {
    label: '1MoreBlock Features',
    playerDirectory: 'plugins',
  },
  'custom-server-plugin': {
    label: 'Custom Server Plugins',
    playerDirectory: 'custom-server-plugins',
  },
  'other-server-feature': {
    label: 'Other Server Features',
    playerDirectory: 'other-server-features',
  },
});

const PROJECT_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LOCAL_USER_PROFILE_PATH_PATTERNS = [
  /(?<![A-Za-z]:)\/Users\/[^/\s`"'<>]+(?:\/[^\s`"'<>]*)?/g,
  /\/home\/[^/\s`"'<>]+(?:\/[^\s`"'<>]*)?/g,
  /[A-Za-z]:[\\/]+Users[\\/]+[^\\/\s`"'<>]+(?:[\\/]+[^\s`"'<>]*)?/gi,
];
const REQUIRED_MANIFEST_FIELDS = [
  'id',
  'name',
  'category',
  'docs_url',
  'player_guide',
];

export async function pathIsFile(file) {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

export async function pathIsDirectory(directory) {
  try {
    return (await stat(directory)).isDirectory();
  } catch {
    return false;
  }
}

export function findLocalUserProfilePaths(source) {
  if (typeof source !== 'string') {
    return [];
  }

  const matches = LOCAL_USER_PROFILE_PATH_PATTERNS.flatMap((pattern) => (
    [...source.matchAll(pattern)].map((match) => ({
      index: match.index,
      value: match[0],
    }))
  ));

  return matches
    .filter((match) => !/https?:\/\/[^\s`"'<>]*$/i.test(source.slice(0, match.index)))
    .sort((left, right) => left.index - right.index)
    .map((match) => match.value);
}

export function assertProjectId(value, label = 'Project id') {
  if (typeof value !== 'string' || !PROJECT_ID_PATTERN.test(value)) {
    throw new Error(`${label} must use lowercase letters, numbers, and single hyphens: ${value ?? '<missing>'}`);
  }
  return value;
}

export function projectNamespaceRoot(repoRoot, projectId) {
  return path.join(repoRoot, 'project-docs', assertProjectId(projectId));
}

export function assertSafeRelativePath(value, label) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${label} must be a non-empty relative path.`);
  }
  const normalized = path.posix.normalize(value.replaceAll('\\', '/'));
  if (path.isAbsolute(value) || normalized === '..' || normalized.startsWith('../')) {
    throw new Error(`${label} must stay inside its project namespace: ${value}`);
  }
  return normalized;
}

export function assertPathRelativeToDocs(value, label) {
  if (typeof value !== 'string' || !value.trim() || path.isAbsolute(value)) {
    throw new Error(`${label} must be a non-empty relative path.`);
  }
  const normalized = path.posix.normalize(`docs/${value.replaceAll('\\', '/')}`);
  if (normalized === '..' || normalized.startsWith('../')) {
    throw new Error(`${label} must stay inside its project namespace: ${value}`);
  }
  return normalized;
}

export function validateManifest(manifest, sourceLabel = 'manifest') {
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
    throw new Error(`${sourceLabel} must contain a YAML object.`);
  }
  for (const field of REQUIRED_MANIFEST_FIELDS) {
    if (manifest[field] === undefined || manifest[field] === null || manifest[field] === '') {
      throw new Error(`${sourceLabel} is missing required field: ${field}`);
    }
  }
  assertProjectId(manifest.id, `${sourceLabel} id`);
  if (!CATEGORY_DEFINITIONS[manifest.category]) {
    throw new Error(`${sourceLabel} has unsupported category: ${manifest.category}`);
  }
  if (manifest.category === 'one-more-block-feature') {
    throw new Error(`${sourceLabel} cannot claim the reserved CMI feature category.`);
  }
  if (typeof manifest.summary !== 'string' || !manifest.summary.trim()) {
    throw new Error(`${sourceLabel} is missing required field: summary`);
  }
  const expectedPrefix = `https://docs.1moreblock.com/${CATEGORY_DEFINITIONS[manifest.category].playerDirectory}/${manifest.id}/`;
  if (manifest.docs_url !== expectedPrefix) {
    throw new Error(`${sourceLabel} docs_url must be ${expectedPrefix}`);
  }
  assertSafeRelativePath(manifest.player_guide, `${sourceLabel} player_guide`);
  if (manifest.staff_guide) {
    assertSafeRelativePath(manifest.staff_guide, `${sourceLabel} staff_guide`);
  }
  if (manifest.staff_documents !== undefined) {
    if (!manifest.staff_documents || typeof manifest.staff_documents !== 'object' || Array.isArray(manifest.staff_documents)) {
      throw new Error(`${sourceLabel} staff_documents must be a slug-to-file object.`);
    }
    for (const [slug, file] of Object.entries(manifest.staff_documents)) {
      assertProjectId(slug, `${sourceLabel} staff_documents slug`);
      if (slug === 'index') {
        throw new Error(`${sourceLabel} staff_documents cannot replace the staff index.`);
      }
      assertSafeRelativePath(file, `${sourceLabel} staff_documents.${slug}`);
    }
  }
  if (manifest.technical_readme) {
    assertPathRelativeToDocs(manifest.technical_readme, `${sourceLabel} technical_readme`);
  }
  if (manifest.public_readme) {
    assertSafeRelativePath(manifest.public_readme, `${sourceLabel} public_readme`);
  }
  if (manifest.catalogue_json || manifest.catalogue_csv) {
    if (!manifest.catalogue_json || !manifest.catalogue_csv) {
      throw new Error(`${sourceLabel} must provide both catalogue_json and catalogue_csv.`);
    }
    assertSafeRelativePath(manifest.catalogue_json, `${sourceLabel} catalogue_json`);
    assertSafeRelativePath(manifest.catalogue_csv, `${sourceLabel} catalogue_csv`);
  }
  if (manifest.marketplace_snapshot_json || manifest.marketplace_snapshot_csv) {
    if (!manifest.marketplace_snapshot_json || !manifest.marketplace_snapshot_csv) {
      throw new Error(`${sourceLabel} must provide both marketplace_snapshot_json and marketplace_snapshot_csv.`);
    }
    if (manifest.id !== 'shopchest') {
      throw new Error(`${sourceLabel} marketplace_snapshot_* fields are reserved for the ShopChest marketplace export.`);
    }
    assertSafeRelativePath(
      manifest.marketplace_snapshot_json,
      `${sourceLabel} marketplace_snapshot_json`,
    );
    assertSafeRelativePath(
      manifest.marketplace_snapshot_csv,
      `${sourceLabel} marketplace_snapshot_csv`,
    );
  }
  if (manifest.main_command && !String(manifest.main_command).startsWith('/')) {
    throw new Error(`${sourceLabel} main_command must start with /.`);
  }
  if (manifest.category === 'custom-server-plugin') {
    for (const field of ['main_command', 'technical_readme', 'java_target', 'paper_target']) {
      if (manifest[field] === undefined || manifest[field] === null || manifest[field] === '') {
        throw new Error(`${sourceLabel} is missing required field: ${field}`);
      }
    }
    if (manifest.official_project !== true) {
      throw new Error(`${sourceLabel} must set official_project: true for a custom server plugin.`);
    }
  }
  if (manifest.category === 'other-server-feature') {
    if (manifest.official_project !== false) {
      throw new Error(`${sourceLabel} must set official_project: false for a third-party server feature.`);
    }
    if (typeof manifest.official_wiki !== 'string' || !/^https:\/\//.test(manifest.official_wiki)) {
      throw new Error(`${sourceLabel} must provide an HTTPS official_wiki URL.`);
    }
    if (typeof manifest.last_reviewed !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(manifest.last_reviewed)) {
      throw new Error(`${sourceLabel} must provide last_reviewed in YYYY-MM-DD format.`);
    }
  }
  return manifest;
}

export async function readManifest(file) {
  let parsed;
  try {
    parsed = yaml.load(await readFile(file, 'utf8'));
  } catch (error) {
    throw new Error(`Could not read ${file}: ${error.message}`);
  }
  return validateManifest(parsed, file);
}

export async function loadRegistry(repoRoot) {
  const file = path.join(repoRoot, 'docs-sources.json');
  const registry = JSON.parse(await readFile(file, 'utf8'));
  if (registry.schemaVersion !== 1 || !Array.isArray(registry.projects)) {
    throw new Error('docs-sources.json must use schemaVersion 1 and contain a projects array.');
  }
  const ids = new Set();
  for (const project of registry.projects) {
    assertProjectId(project.id, 'Registry project id');
    if (ids.has(project.id)) {
      throw new Error(`Duplicate project id in docs-sources.json: ${project.id}`);
    }
    ids.add(project.id);
    if (!CATEGORY_DEFINITIONS[project.category]) {
      throw new Error(`Registry project ${project.id} has unsupported category: ${project.category}`);
    }
    if (!['cmi-api', 'manifest'].includes(project.adapter)) {
      throw new Error(`Registry project ${project.id} has unsupported adapter: ${project.adapter}`);
    }
    if (project.adapter === 'cmi-api' && project.id !== 'cmi-api') {
      throw new Error('The cmi-api adapter is reserved for the cmi-api project.');
    }
    if (project.adapter === 'cmi-api' && project.category !== 'one-more-block-feature') {
      throw new Error('The cmi-api project must use category one-more-block-feature.');
    }
    if (project.adapter === 'manifest' && project.category !== 'custom-server-plugin') {
      throw new Error(`Manifest project ${project.id} must use category custom-server-plugin.`);
    }
    if (typeof project.defaultSource !== 'string' || !project.defaultSource.trim()) {
      throw new Error(`Registry project ${project.id} needs a defaultSource.`);
    }
    if (path.isAbsolute(project.defaultSource)) {
      throw new Error(`Registry project ${project.id} defaultSource must be a portable relative path.`);
    }
    if (project.publicFiles !== undefined) {
      const { publicFiles } = project;
      const label = `Registry project ${project.id} publicFiles`;
      if (project.adapter !== 'manifest' || !publicFiles || typeof publicFiles !== 'object'
          || Array.isArray(publicFiles) || !Object.keys(publicFiles).length) {
        throw new Error(`${label} must map standalone documentation paths to selections.`);
      }
      for (const [file, choice] of Object.entries(publicFiles)) {
        if (file !== 'README.md' && !/^docs\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.(?:md|csv|json)$/i.test(file)) {
          throw new Error(`${label} contains an invalid document path: ${file}`);
        }
        if (choice !== 'full' && !(file.endsWith('.md') && Array.isArray(choice) && choice.length
            && choice.every(heading => typeof heading === 'string' && heading.trim())
            && new Set(choice).size === choice.length)) {
          throw new Error(`${label} needs "full" or unique Markdown headings for ${file}.`);
        }
      }
    }
    if (project.requiredPrivateDocs !== undefined) {
      if (!Array.isArray(project.requiredPrivateDocs)) {
        throw new Error(`Registry project ${project.id} requiredPrivateDocs must be an array.`);
      }
      const privatePaths = new Set();
      for (const value of project.requiredPrivateDocs) {
        const normalized = assertSafeRelativePath(value, `Registry project ${project.id} requiredPrivateDocs entry`);
        if (normalized === '.') {
          throw new Error(`Registry project ${project.id} requiredPrivateDocs cannot exclude all docs.`);
        }
        if (privatePaths.has(normalized)) {
          throw new Error(`Registry project ${project.id} has duplicate requiredPrivateDocs entry: ${normalized}`);
        }
        privatePaths.add(normalized);
      }
    }
  }
  return registry;
}

export async function discoverDirectories(root) {
  if (!await pathIsDirectory(root)) {
    return [];
  }
  const entries = await readdir(root, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name)
    .sort((left, right) => left.localeCompare(right));
}

export async function loadAdditionalEntries(repoRoot, registry = null) {
  const activeRegistry = registry ?? await loadRegistry(repoRoot);
  const entries = [];

  for (const project of activeRegistry.projects.filter((entry) => entry.adapter === 'manifest')) {
    const namespaceRoot = path.join(repoRoot, 'project-docs', project.id);
    const manifestFile = path.join(namespaceRoot, 'docs', 'plugin-docs.yml');
    const manifest = await readManifest(manifestFile);
    if (manifest.id !== project.id) {
      throw new Error(`Imported manifest id ${manifest.id} does not match registry id ${project.id}.`);
    }
    if (manifest.category !== project.category) {
      throw new Error(`Imported manifest category for ${project.id} does not match docs-sources.json.`);
    }
    entries.push({
      manifest,
      kind: 'imported',
      root: namespaceRoot,
      playerGuideFile: path.join(namespaceRoot, 'docs', assertSafeRelativePath(manifest.player_guide, `${project.id} player_guide`)),
      staffGuideFile: manifest.staff_guide
        ? path.join(namespaceRoot, 'docs', assertSafeRelativePath(manifest.staff_guide, `${project.id} staff_guide`))
        : null,
      staffDocumentFiles: Object.entries(manifest.staff_documents ?? {}).map(([slug, file]) => ({
        slug,
        file: path.join(namespaceRoot, 'docs', assertSafeRelativePath(file, `${project.id} staff_documents.${slug}`)),
      })),
      catalogueJsonFile: manifest.catalogue_json
        ? path.join(namespaceRoot, 'docs', assertSafeRelativePath(manifest.catalogue_json, `${project.id} catalogue_json`))
        : null,
      catalogueCsvFile: manifest.catalogue_csv
        ? path.join(namespaceRoot, 'docs', assertSafeRelativePath(manifest.catalogue_csv, `${project.id} catalogue_csv`))
        : null,
      marketplaceSnapshotJsonFile: manifest.marketplace_snapshot_json
        ? path.join(
          namespaceRoot,
          'docs',
          assertSafeRelativePath(
            manifest.marketplace_snapshot_json,
            `${project.id} marketplace_snapshot_json`,
          ),
        )
        : null,
      marketplaceSnapshotCsvFile: manifest.marketplace_snapshot_csv
        ? path.join(
          namespaceRoot,
          'docs',
          assertSafeRelativePath(
            manifest.marketplace_snapshot_csv,
            `${project.id} marketplace_snapshot_csv`,
          ),
        )
        : null,
    });
  }

  const catalogRoot = path.join(repoRoot, 'catalog', 'other-server-features');
  for (const id of await discoverDirectories(catalogRoot)) {
    const entryRoot = path.join(catalogRoot, id);
    const manifest = await readManifest(path.join(entryRoot, 'plugin-docs.yml'));
    if (manifest.id !== id) {
      throw new Error(`Catalog directory ${id} contains manifest id ${manifest.id}.`);
    }
    if (manifest.category !== 'other-server-feature') {
      throw new Error(`Catalog entry ${id} must use category other-server-feature.`);
    }
    entries.push({
      manifest,
      kind: 'catalog',
      root: entryRoot,
      playerGuideFile: path.join(entryRoot, assertSafeRelativePath(manifest.player_guide, `${id} player_guide`)),
      staffGuideFile: manifest.staff_guide
        ? path.join(entryRoot, assertSafeRelativePath(manifest.staff_guide, `${id} staff_guide`))
        : null,
      staffDocumentFiles: [],
    });
  }

  const ids = new Set();
  const urls = new Set();
  for (const entry of entries) {
    if (ids.has(entry.manifest.id)) {
      throw new Error(`Duplicate documentation id: ${entry.manifest.id}`);
    }
    if (urls.has(entry.manifest.docs_url)) {
      throw new Error(`Duplicate documentation URL: ${entry.manifest.docs_url}`);
    }
    if (!await pathIsFile(entry.playerGuideFile)) {
      throw new Error(`Player guide is missing for ${entry.manifest.id}: ${entry.playerGuideFile}`);
    }
    if (entry.staffGuideFile && !await pathIsFile(entry.staffGuideFile)) {
      throw new Error(`Staff guide is missing for ${entry.manifest.id}: ${entry.staffGuideFile}`);
    }
    for (const document of entry.staffDocumentFiles) {
      if (!await pathIsFile(document.file)) {
        throw new Error(`Staff document ${document.slug} is missing for ${entry.manifest.id}: ${document.file}`);
      }
    }
    if (entry.catalogueJsonFile && !await pathIsFile(entry.catalogueJsonFile)) {
      throw new Error(`Catalogue JSON is missing for ${entry.manifest.id}: ${entry.catalogueJsonFile}`);
    }
    if (entry.catalogueCsvFile && !await pathIsFile(entry.catalogueCsvFile)) {
      throw new Error(`Catalogue CSV is missing for ${entry.manifest.id}: ${entry.catalogueCsvFile}`);
    }
    if (entry.marketplaceSnapshotJsonFile && !await pathIsFile(entry.marketplaceSnapshotJsonFile)) {
      throw new Error(
        `Marketplace snapshot JSON is missing for ${entry.manifest.id}: ${entry.marketplaceSnapshotJsonFile}`,
      );
    }
    if (entry.marketplaceSnapshotCsvFile && !await pathIsFile(entry.marketplaceSnapshotCsvFile)) {
      throw new Error(
        `Marketplace snapshot CSV is missing for ${entry.manifest.id}: ${entry.marketplaceSnapshotCsvFile}`,
      );
    }
    if (entry.marketplaceSnapshotJsonFile && entry.marketplaceSnapshotCsvFile) {
      let snapshotJson;
      let snapshotCsv;
      try {
        snapshotJson = JSON.parse(await readFile(entry.marketplaceSnapshotJsonFile, 'utf8'));
      } catch (error) {
        throw new Error(`Marketplace snapshot JSON could not be read for ${entry.manifest.id}: ${error.message}`);
      }
      try {
        snapshotCsv = await readFile(entry.marketplaceSnapshotCsvFile, 'utf8');
      } catch (error) {
        throw new Error(`Marketplace snapshot CSV could not be read for ${entry.manifest.id}: ${error.message}`);
      }
      try {
        validateMarketplaceSnapshotPair(snapshotJson, snapshotCsv);
      } catch (error) {
        throw new Error(`Marketplace snapshot pair is invalid for ${entry.manifest.id}: ${error.message}`);
      }
    }
    ids.add(entry.manifest.id);
    urls.add(entry.manifest.docs_url);
  }
  return entries;
}

export function githubBlobUrl(repository, relativePath = '') {
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `https://github.com/${repository}/blob/main${cleanPath ? `/${cleanPath}` : ''}`;
}
