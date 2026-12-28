import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export function freshness(date, days, now = new Date()) {
  if (!date) return 'undated';
  const time = Date.parse(date);
  const today = Date.parse(now.toISOString().slice(0, 10));
  if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== date || time > today) return 'invalid';
  return today - time >= days * 86400000 ? 'due' : 'current';
}

export async function reviewDates(entries, root) {
  const items = [];
  function source(label, file, review) {
    let date = review;
    if (!date) {
      try {
        date = execFileSync('git', ['log', '-1', '--format=%cs', '--', path.relative(root, file)],
          { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      } catch {
        // An exported checkout can be inspected without Git.
      }
    }
    items.push({ label, date, basis: review ? 'reviewed' : 'last committed' });
  }
  source('1MB Library', path.join(root, 'project-docs/cmi-api/docs'));
  for (const entry of entries) {
    source(entry.manifest.id, entry.playerGuideFile, entry.manifest.last_reviewed);
    if (entry.catalogueJsonFile) {
      const data = JSON.parse(await readFile(entry.catalogueJsonFile, 'utf8'));
      items.push({ label: entry.manifest.id + ' prices', date: data.source?.generatedAt?.slice(0, 10), basis: 'snapshot' });
    }
    if (entry.marketplaceSnapshotJsonFile) {
      const data = JSON.parse(await readFile(entry.marketplaceSnapshotJsonFile, 'utf8'));
      items.push({ label: entry.manifest.id + ' marketplace', date: data.metadata.capturedAt.slice(0, 10), basis: 'snapshot' });
    }
  }
  return items;
}

export function checkCommands(data, guides) {
  if (data?.schemaVersion !== 1 || !Array.isArray(data.commands) || !data.commands.length) {
    return ['Missing or unsupported player command catalogue.'];
  }
  const errors = [];
  const seen = new Set();
  for (const row of data.commands) {
    const label = `${row.feature} ${row.command}`;
    const key = JSON.stringify([row.guide, row.command]);
    if (seen.has(key)) errors.push(`Duplicate command for ${label}`);
    seen.add(key);
    if (!row.feature || !row.category || row.audience !== 'player' || !/^\/\S/.test(row.command)
        || !Array.isArray(row.aliases) || row.aliases.some(alias => !/^\/\S+$/.test(alias))) {
      errors.push(`Invalid command metadata for ${label}`);
    }
    if (!row.description?.trim() || /^(?:(?:player|console|staff|admin|everyone|anyone)(?:\/(?:console|player))?|runs the .+ action)\.?$/i.test(row.description.trim())) {
      errors.push(`Review command description for ${label}`);
    }
    if (row.example !== null && (!/^\/\S/.test(row.example) || /[<>[\]|{}\r\n]|\bexample\b/i.test(row.example))) {
      errors.push(`Review command example for ${label}`);
    }
    if (!Array.isArray(row.relatedGuides)) errors.push(`Missing related guide list for ${label}`);
    for (const link of [row.guide, ...(row.relatedGuides ?? [])]) {
      if (!guides.has(link)) errors.push(`Command ${label} points to a missing guide ${link}`);
    }
  }
  return errors;
}
