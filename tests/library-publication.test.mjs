import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { publishLibraryGuides } from '../scripts/library-guides.mjs';

async function fixture(t) {
  const root = await mkdtemp(path.join(tmpdir(), 'library-public-'));
  t.after(() => rm(root, { force: true, recursive: true }));
  const target = path.join(root, 'staging');
  await mkdir(target);
  await mkdir(path.join(root, 'docs'), { recursive: true });
  await mkdir(path.join(root, 'public-docs'));
  await writeFile(path.join(root, 'README.md'), 'Private installation details');
  await writeFile(path.join(root, 'public-docs/README.md'), '# Public overview\n');
  await writeFile(path.join(root, 'docs/future.md'), 'Unreviewed project notes');
  const source = path.join(root, 'docs/example.md');
  await writeFile(source, '# Example\n\nIntroductory notes.\n\n## Safe\n\nUse /help.\n\n## Staff notes\n\nDo not publish.\n');
  async function publish(entries) {
    await writeFile(path.join(root, 'public-docs/library.json'), JSON.stringify(entries));
    return publishLibraryGuides(root, target, ['private']);
  }
  return { root, target, publish, source };
}

test('the Library publishes only selected files and headings from the approved source', async t => {
  const { target, publish } = await fixture(t);
  await publish({ 'README.md': 'public', 'docs/example.md': ['Safe'] });
  assert.equal(await readFile(path.join(target, 'README.md'), 'utf8'), '# Public overview\n');
  assert.deepEqual(await readdir(path.join(target, 'docs')), ['example.md']);
  assert.equal(await readFile(path.join(target, 'docs/example.md'), 'utf8'), '# Example\n\n## Safe\n\nUse /help.\n');
  await publish({ 'README.md': 'public', 'docs/example.md': ['# Example', 'Safe'] });
  assert.equal(await readFile(path.join(target, 'docs/example.md'), 'utf8'), '# Example\n\nIntroductory notes.\n\n## Safe\n\nUse /help.\n');
});

test('a missing or ambiguous heading, a private path or a link cannot widen an export', async t => {
  const { root, publish, source } = await fixture(t);
  const base = { 'README.md': 'public' };
  await assert.rejects(publish({ 'README.md': 'full' }), /README/);
  await assert.rejects(publish({ ...base, 'docs/example.md': ['Missing'] }), /Missing/);
  await writeFile(source, '# Example\n\n## Safe\n\nFirst.\n\n## Safe\n\nSecond.\n');
  await assert.rejects(publish({ ...base, 'docs/example.md': ['Safe'] }), /Safe/);
  for (const file of ['docs/../README.md', 'docs/private/notes.md', 'docs/.env', '../secret.md']) {
    await assert.rejects(publish({ ...base, [file]: 'full' }), /path/i);
  }
  await symlink(path.join(root, 'README.md'), path.join(root, 'docs/link.md'));
  await assert.rejects(publish({ ...base, 'docs/link.md': 'full' }), /link/i);
});

test('fenced examples cannot be used to select headings and private identifiers stop the import', async t => {
  const { source, publish } = await fixture(t);
  const entries = { 'README.md': 'public', 'docs/example.md': ['Safe'] };
  await writeFile(source, '# Example\n\n```\n## Safe\n```\nDo not publish.\n');
  await assert.rejects(publish(entries), /Safe/);
  for (const sample of [
    '1'.repeat(18), '12345678-' + 'abcd-'.repeat(3) + '1'.repeat(12), '/Users/' + 'example/file',
    'https://discord.com/' + 'api/webhooks/1/test', [10, 23, 45, 67].join('.'), '.scratch/rehearsal',
    'password' + '=example-value', 'docs/compatibility-tests/report.md', 'internal-docs/notes.md',
  ]) {
    await writeFile(source, '# Example\n\n## Safe\n\n' + sample + '\n');
    await assert.rejects(publish(entries), error => /sensitive/i.test(error.message) && !error.message.includes(sample));
  }
});

test('new Library guides keep conditional and staff commands out of the player index', async () => {
  const root = fileURLToPath(new URL('../src/content/docs/player-guides/', import.meta.url));
  const commands = await readFile(path.join(root, 'commands.mdx'), 'utf8');
  const index = await readFile(path.join(root, 'plugins/index.mdx'), 'utf8');
  for (const slug of ['chestfinder', 'coreprotect', 'joinguard', 'nosplitlines']) {
    assert.ok(index.includes(`href="./${slug}/"`), slug);
    assert.ok(!commands.includes(`href="../plugins/${slug}/"`), slug);
  }
  const read = file => readFile(path.join(root, 'plugins', file), 'utf8');
  assert.match(await read('chestfinder.md'), /only where the feature is enabled/i);
  assert.match(await read('nosplitlines.md'), /creative mode/i);
  assert.match(await read('joinguard.md'), /passive mode/i);
  assert.match(await read('coreprotect.md'), /review an alert/i);
  assert.doesNotMatch(await read('ghosthunt.mdx'), /\]\(#november-2026-ghost-point-shop\)/);
});
