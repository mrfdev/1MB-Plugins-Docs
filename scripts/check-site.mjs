import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import { loadAdditionalEntries } from './docs-lib.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = 'https://docs.1moreblock.com';
const files = new Set((await readdir('dist', { recursive: true })).map(file => '/' + file.replaceAll('\\', '/')));
const pages = new Map();
const problems = new Set();

function scan(node, page) {
  if (node.attrs) {
    const attrs = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));
    if (attrs.id) page.ids.add(attrs.id);
    if (node.tagName === 'meta' && attrs['http-equiv']?.toLowerCase() === 'refresh') {
      page.redirect = attrs.content.split(/;\s*url=/i)[1];
    }
    if (node.tagName === 'a' && attrs.href) {
      page.links.add(attrs.href);
      if (attrs.href.includes('/edit/main/src/content/docs/')) {
        problems.add('Edit links must target a source or issue, never generated pages.');
      }
    }
  }
  for (const child of node.childNodes ?? []) scan(child, page);
}

for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const page = { ids: new Set(), links: new Set() };
  scan(parse(await readFile('dist' + file, 'utf8')), page);
  pages.set(file.replace(/\/index\.html$/, '/'), page);
}

for (const [from, page] of pages) {
  for (const href of page.links) {
    const target = new URL(href, site + from);
    if (target.origin !== site) continue;
    const path = decodeURIComponent(target.pathname).replace(/\/index\.html$/, '/');
    const destination = pages.get(path) ?? pages.get(path + '/');
    if (!destination) {
      if (!files.has(path) || path.endsWith('/')) problems.add(`${from} links to missing ${href}`);
    } else if (target.hash && !destination.ids.has(decodeURIComponent(target.hash.slice(1)))) {
      problems.add(`${from} links to missing section ${href}`);
    }
  }
}

const entries = await loadAdditionalEntries(root);
for (const { manifest } of entries) {
  const alias = new URL(manifest.docs_url).pathname;
  const guide = '/player-guides' + alias;
  if (pages.get(alias)?.redirect !== guide || !pages.has(guide)) {
    problems.add(`Expected redirect ${alias} → ${guide}`);
  }
}
if (problems.size) throw new Error([...problems].join('\n'));
console.log(`Verified internal links, anchors and ${entries.length} manifest redirects in ${pages.size} HTML files.`);
