import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const catalogue = JSON.parse(readFileSync('public/commands.json', 'utf8'));
export const commandFeatures = new Map(catalogue.commands.map(row => [row.guide, row.feature]));

// Use committed player-facing text, so a rebuild or a batch edit of frontmatter
// doesn't mark the entire site as new. Skip the list in source archives.
export function recentGuides(entries) {
  let history;
  try {
    history = execFileSync('git', [
      'log', '-50', '--format=@%cs', '--name-only', '--diff-filter=AM',
      '-G', '^(## |[A-Z]|[0-9]+[.] |[-*] |\\| )', '--', 'src/content/docs/player-guides',
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return [];
  }
  const guides = new Map(entries.map(({ id, data }) => [id, data.title]));
  const recent = new Map();
  let date;
  for (const line of history.split('\n')) {
    if (line.startsWith('@')) date = line.slice(1);
    if (!line.startsWith('src/content/docs/')) continue;
    const id = line.slice('src/content/docs/'.length).replace(/(?:\/index)?\.mdx?$/, '');
    const href = '/' + id + '/';
    if (!guides.has(id) || recent.has(id)) continue;
    if (id.startsWith('player-guides/plugins/') && !commandFeatures.has(href)) continue;
    if (id.split('/').length === 2 && !/getting-started|next-and-guidance/.test(id)) continue;
    recent.set(id, { date, label: guides.get(id), href });
    if (recent.size === 4) break;
  }
  return [...recent.values()];
}
