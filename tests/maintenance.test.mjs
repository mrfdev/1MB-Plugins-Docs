import test from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';

test('drift checks reject a stale public command catalogue even when pages match', async t => {
  const temp = await mkdtemp(path.join(os.tmpdir(), 'docs-drift-'));
  t.after(() => rm(temp, { recursive: true, force: true }));
  await mkdir(path.join(temp, 'src/content/docs'), { recursive: true });
  await mkdir(path.join(temp, 'scripts'));
  await mkdir(path.join(temp, 'public'));
  await symlink(path.resolve('node_modules'), path.join(temp, 'node_modules'), 'dir');
  await cp('scripts/check-generated-docs.mjs', path.join(temp, 'scripts/check-generated-docs.mjs'));
  await writeFile(path.join(temp, 'scripts/generate-site-content.mjs'),
    "import { writeFileSync } from 'node:fs'; writeFileSync('public/commands.json', 'fresh');");
  await writeFile(path.join(temp, 'public/commands.json'), 'stale');
  const result = spawnSync(process.execPath, ['scripts/check-generated-docs.mjs'], { cwd: temp, encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /public\/commands.json/);
});

test('freshness distinguishes an old review from an undated guide and a current review', async () => {
  const { freshness } = await import('../scripts/docs-health.mjs');
  const now = new Date('2026-12-28T11:00:00Z');
  assert.equal(freshness('2026-09-29', 90, now), 'due');
  assert.equal(freshness('2026-09-30', 90, now), 'current');
  assert.equal(freshness('2026-02-31', 90, now), 'invalid');
  assert.equal(freshness('2026-12-29', 90, now), 'invalid');
  assert.equal(freshness(undefined, 90, now), 'undated');
});

test('command checks flag audience-only descriptions, placeholders and missing guides', async () => {
  const { checkCommands } = await import('../scripts/docs-health.mjs');
  const item = { feature: 'Jobs', command: '/jobs', audience: 'player', description: 'Player', aliases: [],
    example: '/jobs example', category: 'Other Server Features', guide: '/player-guides/missing/', relatedGuides: [] };
  const errors = checkCommands({ schemaVersion: 1, commands: [item] }, new Set());
  assert.match(errors.join(' '), /description/);
  assert.match(errors.join(' '), /example/);
  assert.match(errors.join(' '), /missing/);
});
