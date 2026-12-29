import { cp, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import yaml from 'js-yaml';
import { checkLibraryGuide, readSource, selectSections } from './library-guides.mjs';

export function checkStandaloneGuide(text, file, selection) {
  // Neither the nil UUID nor PlaceholderAPI's public URL is a local player or profile path.
  const scan = text.replaceAll('00000000-0000-0000-0000-000000000000', '<uuid>')
    .replaceAll('https://wiki.placeholderapi.com/users/commands/', 'PlaceholderAPI commands');
  checkLibraryGuide(scan, file);
  if (Array.isArray(selection) && selectSections(text, selection, file) !== text) {
    throw new Error(`Unreviewed sections in ${file}`);
  }
}

const publicManifestFields = new Set([
  'id', 'name', 'category', 'summary', 'main_command', 'docs_url', 'player_guide',
  'staff_guide', 'staff_documents', 'technical_readme', 'public_readme',
  'catalogue_json', 'catalogue_csv', 'marketplace_snapshot_json', 'marketplace_snapshot_csv',
  'java_target', 'test_runtime', 'paper_target', 'paper_api', 'paper_build', 'paper_channel',
  'coreprotect_target', 'coreprotect_api', 'official_project', 'repository', 'official_wiki',
  'version', 'build', 'artifact', 'source_available', 'third_party_plugin', 'patched_artifact',
  'plugin_version', 'build_number', 'last_reviewed',
]);

function publicManifest(manifest, files) {
  const published = Object.fromEntries(Object.entries(manifest).filter(([key]) => publicManifestFields.has(key)));
  if (manifest.staff_documents) {
    published.staff_documents = Object.fromEntries(Object.entries(manifest.staff_documents)
      .filter(([, file]) => Object.hasOwn(files, `docs/${file}`)));
  }
  return yaml.dump(published, { lineWidth: -1 });
}

function publicLinks(text, project, sourceFile, files) {
  const root = `https://github.com/${project.repository}`;
  const dir = path.posix.dirname(sourceFile);
  return text.replace(/\[([^\]\n]+)\]\(([^\s)]+)\)/g, (original, label, href) => {
    if (href === root) return label;
    const [url, anchor] = href.split('#', 2);
    const repoFile = url.startsWith(`${root}/blob/`) && url.slice(root.length).match(/^\/blob\/(?:main|master)\/(.+)$/);
    if (!repoFile && (!url || /^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(url) || url.endsWith('/'))) return original;
    const file = repoFile ? repoFile[1] : path.posix.join(dir, url);
    // Keep references to unexported evidence as plain text, never as broken or private links.
    if (file !== 'README.md' && !Object.hasOwn(files, file)) return label;
    const link = path.posix.relative(dir, file);
    return `[${label}](${link}${anchor ? '#' + anchor : ''})`;
  });
}

export async function publishSelectedFiles(project, manifest, root, staging, publicReadme, exclusions) {
  const readme = path.relative(root, publicReadme).replaceAll(path.sep, '/');
  if (!Object.hasOwn(project.publicFiles, readme)) {
    throw new Error(`Select the public README for ${project.id}: ${readme}`);
  }
  const files = { ...project.publicFiles, 'docs/plugin-docs.yml': 'full' };
  for (const [file, choice] of Object.entries(files)) {
    if (exclusions.some(item => file === `docs/${item}` || file.startsWith(`docs/${item}/`))) {
      throw new Error(`Private file selected for ${project.id}: ${file}`);
    }
    let text = file === 'docs/plugin-docs.yml'
      ? publicManifest(manifest, files)
      : await readSource(root, file);
    if (Array.isArray(choice)) text = selectSections(text, choice, file);
    if (file.endsWith('.md')) {
      text = publicLinks(text, project, file, files);
      text = text.replace(/(\/xlu (?:uuid )?)[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\b/gi, '$1<player-uuid>');
    }
    // Match the Git checkout format so a fresh clone also reports a current snapshot.
    if (file === `docs/${manifest.marketplace_snapshot_csv}`) text = text.replaceAll('\r\n', '\n');
    checkStandaloneGuide(text, `${project.id}/${file}`);
    const target = path.join(staging, file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, text);
  }
  if (readme !== 'README.md') await cp(path.join(staging, readme), path.join(staging, 'README.md'));
}
