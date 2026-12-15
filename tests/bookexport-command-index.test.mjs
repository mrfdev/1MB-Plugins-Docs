import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('BookExport keeps staff draft listing out of the common player command index', async () => {
  const commandIndex = await readFile(
    path.join(repoRoot, 'src', 'content', 'docs', 'player-guides', 'commands.mdx'),
    'utf8',
  );
  const authorGuide = await readFile(
    path.join(repoRoot, 'src', 'content', 'docs', 'player-guides', 'custom-server-plugins', 'bookexport', 'index.md'),
    'utf8',
  );
  const staffCommands = await readFile(
    path.join(repoRoot, 'project-docs', 'bookexport', 'docs', 'commands.md'),
    'utf8',
  );

  for (const command of [
    '/bookexport info',
    '/bookexport version',
    '/bookexport help',
    '/bookexport stage [title]',
    '/bookexport',
  ]) {
    assert.ok(commandIndex.includes(`<code>${command}</code>`), `${command} should stay in the common index`);
  }
  assert.ok(!commandIndex.includes('<code>/bookexport list staged [page]</code>'));
  assert.ok(authorGuide.includes('`/bookexport list staged [page]`'));
  assert.ok(staffCommands.includes('`/bookexport list staged [page]`'));
});
