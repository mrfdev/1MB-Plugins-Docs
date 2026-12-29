import { mkdir, readFile, realpath, writeFile } from 'node:fs/promises';
import path from 'node:path';

// The title stays. Select the introduction with its exact "# Title" and
// level-two sections by name. Renames and duplicate headings require review.
export function selectSections(text, headings, file) {
  const wanted = new Set(headings);
  if (!wanted.size || wanted.size !== headings.length || headings.some(h => typeof h !== 'string' || !h.trim())) {
    throw new Error(`Invalid sections for ${file}`);
  }
  const [title, ...lines] = text.split(/\r?\n/);
  if (!/^# \S/.test(title)) throw new Error(`Missing title in ${file}`);
  const seen = new Set();
  const result = [title];
  let include = wanted.has(title);
  if (include) seen.add(title);
  else result.push('');
  let fence = '';
  for (const line of lines) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (marker && !fence) {
      fence = marker[1];
    } else if (marker && marker[1].startsWith(fence) && !marker[2].trim()) {
      fence = '';
    } else if (!fence && /^ {0,3}#(?:\s|$)/.test(line)) {
      include = false;
    } else if (!fence && /^ {0,3}##(?:\s|$)/.test(line)) {
      const title = line.trim().slice(2).trim();
      include = wanted.has(title);
      if (include && seen.has(title)) throw new Error(`Duplicate heading in ${file}: ${title}`);
      if (include) seen.add(title);
    }
    if (include) result.push(line);
  }
  if (fence) throw new Error(`Unclosed code block in ${file}`);
  for (const title of wanted) {
    if (!seen.has(title)) throw new Error(`Missing heading in ${file}: ${title}`);
  }
  return result.join('\n').trimEnd() + '\n';
}

export async function readSource(root, file) {
  const source = path.join(root, file);
  if (await realpath(source) !== source) throw new Error(`Review symbolic link at ${file}`);
  return readFile(source, 'utf8');
}

// These checks supplement source review. Never print the matching text to a build log.
const sensitive = [
  /(?:\/Users\/|\/home\/|[a-z]:[\\/]Users[\\/]|\/Volumes\/|\.scratch\/|\.codex\/)/i,
  /\b(?:\d{17,20}|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})\b/i,
  /\b(?:(?:127|10)\.\d{1,3}|192\.168|172\.(?:1[6-9]|2\d|3[01]))(?:\.\d{1,3}){2}\b/,
  /\b(?:password|client[_-]?secret|auth[_-]?token|api[_-]?key)\s*[=:]\s*["']?[\w./+-]{8,}/i,
  /(?:\.\.\/)?internal-docs\/|\.ssh\/|\.env\b|:\/\/[^/\s:]+:[^/\s]+@/i,
  /(?:^|\/|\()compatibility-(?:baselines|tests)\/|github\.com\/mrfdev\/1MB-Library(?:[\/#\s)]|$)/i,
  /discord(?:app)?\.com\/api\/webhooks\/|-----BEGIN [\w ]*PRIVATE KEY-----|github_pat_|gh[pousr]_[\w]{20,}/i,
];

export function checkLibraryGuide(text, file) {
  if (text.includes('\0')) throw new Error(`Unexpected binary data in ${file}`);
  const index = text.split('\n').findIndex(line => sensitive.some(pattern => pattern.test(line)));
  if (index >= 0) throw new Error(`Review potentially sensitive content at ${file}:${index + 1}`);
}

// The private project supplies data, never an executable importer. New files are
// private by default, even when they are outside the mandatory exclusion list.
export async function publishLibraryGuides(sourceRoot, stagingRoot, exclusions) {
  const root = await realpath(sourceRoot);
  const guides = JSON.parse(await readSource(root, 'public-docs/library.json'));
  if (guides?.['README.md'] !== 'public') throw new Error('A public Library README is required.');
  for (const [file, choice] of Object.entries(guides)) {
    if (file !== 'README.md' && !/^docs\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.(?:md|txt)$/i.test(file)) {
      throw new Error(`Invalid Library guide path: ${file}`);
    }
    if (exclusions.some(item => file === `docs/${item}` || file.startsWith(`docs/${item}/`))) {
      throw new Error(`Private Library guide path: ${file}`);
    }
    const source = choice === 'public' ? `public-docs/${file}` : file;
    let text = await readSource(root, source);
    if (Array.isArray(choice)) text = selectSections(text, choice, file);
    else if (!['full', 'public'].includes(choice)) throw new Error(`Invalid selection for ${file}`);
    checkLibraryGuide(text, file);
    const target = path.join(stagingRoot, file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, text);
  }
}
