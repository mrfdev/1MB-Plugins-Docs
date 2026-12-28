import { spawnSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { loadAdditionalEntries, pathIsFile } from './docs-lib.mjs';
import { freshness, reviewDates } from './docs-health.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const { values } = parseArgs({ options: {
  days: { type: 'string', default: '90' },
  freshness: { type: 'boolean' },
} });
const days = Number(values.days);
if (!Number.isSafeInteger(days) || days < 1) throw new Error('--days needs a positive whole number.');

function run(script) {
  const result = spawnSync(process.execPath, ['scripts/' + script], { cwd: root, stdio: 'inherit' });
  if (result.status !== 0) process.exitCode = 1;
}

if (!values.freshness) {
  run('validate-docs.mjs');
  run('check-generated-docs.mjs');
  if (await pathIsFile(root + 'dist/index.html')) {
    console.log('Checking links in the last local build. Use npm run build to refresh it.');
    run('check-site.mjs');
  } else {
    console.log('No local build. Run npm run build to check links, sections and redirects.');
  }
}

try {
  const dates = await reviewDates(await loadAdditionalEntries(root), root);
  const groups = new Map();
  for (const item of dates) {
    const status = freshness(item.date, days);
    if (status === 'current' && !values.freshness) continue;
    const label = `${status.padEnd(8)} ${item.basis} ${item.date || 'unknown'}`;
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(item.label);
  }
  console.log(`\nFreshness of ${dates.length} guides, collections and snapshots (review after ${days} days)`);
  for (const [label, names] of [...groups].sort()) console.log(label + '  ' + names.join(', '));
  if (!groups.size) console.log('No reviews due.');
  console.log('A commit date is a fallback when a review date is unavailable. Age warnings are advisory.');
} catch (error) {
  console.error('Cannot complete the freshness report. ' + error.message);
  process.exitCode = 1;
}
