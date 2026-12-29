import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const original = fileURLToPath(new URL('../', import.meta.url));

async function fixture(t, { site = false } = {}) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'docs-sync-'));
  t.after(() => rm(root, { force: true, recursive: true }));
  const repo = path.join(root, 'site');
  for (const dir of ['scripts', 'src/lib']) {
    await cp(path.join(original, dir), path.join(repo, dir), { recursive: true });
  }
  await symlink(path.join(original, 'node_modules'), path.join(repo, 'node_modules'), 'dir');
  const source = path.join(root, 'ShopChest');
  const mirror = path.join(repo, 'project-docs', 'shopchest');
  await cp(path.join(original, 'project-docs', 'shopchest'), mirror, { recursive: true });
  await cp(mirror, source, { recursive: true });
  await writeFile(path.join(source, '.public-docs-excludes'), 'agents\nadr\n');
  const registry = path.join(repo, 'docs-sources.json');
  const projects = JSON.parse(await readFile(path.join(original, 'docs-sources.json'))).projects;
  if (site) {
    for (const dir of ['src/content/docs', 'public', 'catalog', 'project-docs']) {
      await cp(path.join(original, dir), path.join(repo, dir), { recursive: true });
    }
    await cp(path.join(repo, 'project-docs', '1mb-shopgui-plus'), path.join(root, '1MB-ShopGuiPlus'), { recursive: true });
  }
  await writeFile(registry, JSON.stringify({ schemaVersion: 1, projects: site ? projects : projects.filter(p => p.id === 'shopchest') }));
  const env = { ...process.env };
  delete env.PRIVATE_DOCS_SOURCE;
  const run = (...args) => spawnSync(process.execPath, ['scripts/sync-docs.mjs', ...args], {
    cwd: repo, encoding: 'utf8', env,
  });
  return { repo, source, mirror, registry, run };
}

async function selectedSource(t) {
  const context = await fixture(t);
  const { source, registry } = context;
  const config = JSON.parse(await readFile(registry));
  config.projects[0].publicFiles = {
    'README.md': ['Getting started'],
    'docs/player-guide.md': 'full',
  };
  await writeFile(registry, JSON.stringify(config));
  await writeFile(path.join(source, 'docs/plugin-docs.yml'), `id: shopchest
name: ShopChest
category: custom-server-plugin
summary: Player shops
main_command: /shops
docs_url: https://docs.1moreblock.com/custom-server-plugins/shopchest/
player_guide: player-guide.md
technical_readme: ../README.md
java_target: 25
paper_target: "26.3"
official_project: true
`);
  await writeFile(path.join(source, 'README.md'), '# Shops\n\n## Getting started\n\nOpen a shop.\n\n## Local setup\n\nInternal notes.\n');
  return context;
}

test('a reviewed standalone export publishes only selected files and sections on re-import', async t => {
  const { source, mirror, run } = await selectedSource(t);
  await writeFile(path.join(source, 'docs/private-report.md'), 'Private verification evidence');
  const result = run('--import', '--source', source);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(await readFile(path.join(mirror, 'README.md'), 'utf8'), '# Shops\n\n## Getting started\n\nOpen a shop.\n');
  await assert.rejects(readFile(path.join(mirror, 'docs/private-report.md')), { code: 'ENOENT' });
  assert.equal(await readFile(path.join(mirror, 'docs/player-guide.md'), 'utf8'),
    await readFile(path.join(source, 'docs/player-guide.md'), 'utf8'));
});

test('new staff runbooks stay out of both the published files and manifest until approved', async t => {
  const { source, mirror, registry, run } = await selectedSource(t);
  const config = JSON.parse(await readFile(registry));
  config.projects[0].publicFiles['docs/commands.md'] = 'full';
  await writeFile(registry, JSON.stringify(config));
  const manifest = path.join(source, 'docs/plugin-docs.yml');
  await writeFile(manifest, await readFile(manifest, 'utf8') +
    'staff_documents:\n  commands: commands.md\n  investigation: private-report.md\n');
  await writeFile(path.join(source, 'docs/private-report.md'), 'Private investigation');
  const result = run('--project', 'shopchest');
  assert.equal(result.status, 0, result.stderr);
  const published = await readFile(path.join(mirror, 'docs/plugin-docs.yml'), 'utf8');
  assert.match(published, /commands: commands.md/);
  assert.doesNotMatch(published, /investigation|private-report/);
  await assert.rejects(readFile(path.join(mirror, 'docs/private-report.md')), { code: 'ENOENT' });
});

test('public examples use a player placeholder and keep legitimate command documentation links', async t => {
  const { source, mirror, run } = await selectedSource(t);
  const guide = path.join(source, 'docs/player-guide.md');
  const link = 'https://wiki.placeholderapi.com/users/commands/';
  await writeFile(guide, '# Examples\n\n`/xlu uuid 12345678-1234-1234-1234-123456789abc 30`\n\n[Commands](' + link + ')\n');
  const result = run('--project', 'shopchest');
  assert.equal(result.status, 0, result.stderr);
  const published = await readFile(path.join(mirror, 'docs/player-guide.md'), 'utf8');
  assert.match(published, /\/xlu uuid <player-uuid> 30/);
  assert.ok(published.includes(link));
  assert.doesNotMatch(published, /12345678/);
});

test('validation rejects a file copied directly into a reviewed public mirror', async t => {
  const { repo, mirror } = await fixture(t, { site: true });
  await writeFile(path.join(mirror, 'docs/internal-investigation.md'), 'Private verification notes');
  const result = spawnSync(process.execPath, ['scripts/validate-docs.mjs'], { cwd: repo, encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unreviewed.*shopchest\/docs\/internal-investigation.md/);
});

test('validation rejects additional sections and sensitive content added after sync', async t => {
  const { repo, mirror } = await fixture(t, { site: true });
  const installation = path.join(mirror, 'docs/installation.md');
  await writeFile(installation, await readFile(installation, 'utf8') + '\n## Unreviewed setup\n\nPrivate setup.\n');
  const commands = path.join(mirror, 'docs/commands.md');
  await writeFile(commands, await readFile(commands, 'utf8') + '\napi_key=neverPublishThisFixture\n');
  const result = spawnSync(process.execPath, ['scripts/validate-docs.mjs'], { cwd: repo, encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unreviewed.*shopchest\/docs\/installation.md/);
  assert.match(result.stderr, /sensitive.*shopchest\/docs\/commands.md/);
  assert.doesNotMatch(result.stderr, /neverPublishThisFixture/);
});

test('reviewed guides link to public copies without exposing private evidence links', async t => {
  const { source, mirror, run } = await selectedSource(t);
  const material = [
    '# Shops',
    '[start](https://github.com/mrfdev/ShopChest/blob/master/README.md#getting-started)',
    '[private review](verification/evidence.md)',
    '[policy](../README.md#getting-started)',
    '[external](https://example.org/help.md)',
  ].join('\n');
  await writeFile(path.join(source, 'docs/player-guide.md'), material);
  const result = run('--project', 'shopchest');
  assert.equal(result.status, 0, result.stderr);
  const guide = await readFile(path.join(mirror, 'docs/player-guide.md'), 'utf8');
  assert.ok(guide.includes('[start](../README.md#getting-started)'));
  assert.ok(guide.includes('[policy](../README.md#getting-started)'));
  assert.ok(guide.includes('[external](https://example.org/help.md)'));
  assert.ok(guide.includes('private review'));
  assert.doesNotMatch(guide, /verification|evidence.md/);
});

test('a standalone manifest cannot publish unreviewed internal metadata', async t => {
  const { source, mirror, run } = await selectedSource(t);
  const manifest = path.join(source, 'docs/plugin-docs.yml');
  await writeFile(manifest, await readFile(manifest, 'utf8') + 'internal_notes: private workflow\n');
  const result = run('--project', 'shopchest');
  assert.equal(result.status, 0, result.stderr);
  const published = await readFile(path.join(mirror, 'docs/plugin-docs.yml'), 'utf8');
  assert.doesNotMatch(published, /internal_notes|private workflow/);
  assert.match(published, /paper_target: ['"]?26\.3/);
});

test('a renamed heading stops a refresh without exposing nearby internal sections', async t => {
  const { mirror, source, run } = await selectedSource(t);
  const before = await readFile(path.join(mirror, 'README.md'), 'utf8');
  await writeFile(path.join(source, 'README.md'), '# Shops\n\n## New title\n\nUnreviewed notes.\n');
  const result = run('--changed');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Missing heading.*Getting started/);
  assert.equal(await readFile(path.join(mirror, 'README.md'), 'utf8'), before);
});

test('a source exclusion takes priority over a reviewed file', async t => {
  const { source, run } = await selectedSource(t);
  await writeFile(path.join(source, '.public-docs-excludes'), 'agents\nadr\nplayer-guide.md\n');
  const result = run('--status');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Private file selected.*player-guide.md/);
});

test('a ShopChest CSV with CRLF exports the same LF bytes as a Git checkout', async t => {
  const { source, mirror, run } = await fixture(t);
  const csv = 'docs/catalogue/marketplace-snapshot.csv';
  const input = (await readFile(path.join(source, csv), 'utf8')).replace(/\r?\n/g, '\r\n');
  await writeFile(path.join(source, csv), input);
  const result = run('--project', 'shopchest');
  assert.equal(result.status, 0, result.stderr);
  assert.equal((await readFile(path.join(mirror, csv), 'utf8')).includes('\r'), false);
  assert.equal(await readFile(path.join(source, csv), 'utf8'), input);
  assert.match(run('--status').stdout, /shopchest\s+current/);
});

test('registry validation explains an invalid public selection even without a source checkout', async t => {
  const { registry, run } = await selectedSource(t);
  const config = JSON.parse(await readFile(registry));
  const [project] = config.projects;
  project.defaultSource = '../not-checked-out';
  for (const invalid of [null, [], {}, { '../private.md': 'full' }, { 'docs/configuration.md': [] }]) {
    project.publicFiles = invalid;
    await writeFile(registry, JSON.stringify(config));
    const result = run('--status');
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /shopchest.*publicFiles/);
  }
});

test('a symlink cannot substitute a private file for the source manifest', async t => {
  const { source, run } = await selectedSource(t);
  const manifest = path.join(source, 'docs/plugin-docs.yml');
  await cp(manifest, path.join(source, 'private.yml'));
  await rm(manifest);
  await symlink('../private.yml', manifest);
  const result = run('--status');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /symbolic link/);
});

test('re-import preserves mandatory exclusions and rejects a weakened policy before replacing a mirror', async t => {
  const { run, source, mirror, registry } = await fixture(t);
  const refresh = () => run('--import', '--source', source);
  const result = refresh();
  assert.equal(result.status, 0, result.stderr);
  const saved = await readFile(registry, 'utf8');
  assert.deepEqual(JSON.parse(saved).projects[0].requiredPrivateDocs, ['adr', 'agents']);

  const before = await readFile(path.join(mirror, 'README.md'), 'utf8');
  await writeFile(path.join(source, 'docs/public-readme.md'), 'Unpublished replacement');
  await writeFile(path.join(source, '.public-docs-excludes'), 'adr\n');
  const rejected = refresh();
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /must declare.*agents/);
  assert.equal(await readFile(registry, 'utf8'), saved);
  assert.equal(await readFile(path.join(mirror, 'README.md'), 'utf8'), before);
});

test('a public README cannot select a document covered by private exclusions', async t => {
  const { run, source } = await fixture(t);
  const manifest = path.join(source, 'docs', 'plugin-docs.yml');
  await writeFile(manifest, (await readFile(manifest, 'utf8')).replace(
    /^public_readme: .+$/m, 'public_readme: agents/notes.md'));
  await mkdir(path.join(source, 'docs', 'agents'));
  await writeFile(path.join(source, 'docs', 'agents', 'notes.md'), 'Private workflow');
  const rejected = run('--project', 'shopchest');
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /README.*excluded/);
});

test('standalone imports reject symbolic links into private docs', async t => {
  const { run, source } = await fixture(t);
  const docs = path.join(source, 'docs');
  await mkdir(path.join(docs, 'agents'));
  await writeFile(path.join(docs, 'agents', 'notes.md'), 'Private workflow');
  await rm(path.join(docs, 'commands.md'));
  await symlink('agents/notes.md', path.join(docs, 'commands.md'));
  const rejected = run('--project', 'shopchest');
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /symbolic link/);
});

test('status compares publishable files, including uncommitted changes, without refreshing mirrors', async t => {
  const { run, source, mirror, registry } = await fixture(t);
  const config = JSON.parse(await readFile(registry));
  config.projects.push({ ...config.projects[0], id: 'absent', defaultSource: '../absent' });
  await writeFile(registry, JSON.stringify(config));
  await mkdir(path.join(source, 'docs', 'agents'));
  await writeFile(path.join(source, 'docs', 'agents', 'ignored.md'), 'Private workflow');
  await writeFile(path.join(source, 'README.md'), 'Private development notes');
  const before = run('--status');
  assert.equal(before.status, 0, before.stderr);
  assert.match(before.stdout, /shopchest\s+current/);
  assert.match(before.stdout, /source unknown \(Git status unavailable\)/);
  assert.match(before.stdout, /absent\s+missing/);

  const readme = path.join(mirror, 'README.md');
  const originalReadme = await readFile(readme, 'utf8');
  await writeFile(path.join(source, 'docs/public-readme.md'), 'Local edit');
  const after = run('--status');
  assert.equal(after.status, 0, after.stderr);
  assert.match(after.stdout, /shopchest\s+changed/);
  assert.equal(await readFile(readme, 'utf8'), originalReadme);
});

test('changed sync regenerates guides, skips missing sources and leaves current namespaces intact', async t => {
  const { run, source, repo } = await fixture(t, { site: true });
  const other = path.join(repo, 'project-docs', '1mb-shopgui-plus', 'SYNCED_FROM.md');
  const untouched = await readFile(other, 'utf8');
  const guide = path.join(source, 'docs', 'player-guide.md');
  await writeFile(guide, await readFile(guide, 'utf8') + '\nA new ShopChest tip.\n');
  const result = run('--changed');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Synced shopchest/);
  assert.match(result.stdout, /cmi-api\s+missing/);
  assert.equal(await readFile(other, 'utf8'), untouched);
  assert.match(await readFile(path.join(repo, 'src/content/docs/player-guides/custom-server-plugins/shopchest/index.md'), 'utf8'), /A new ShopChest tip/);
  const repeated = run('--changed');
  assert.equal(repeated.status, 0, repeated.stderr);
  assert.match(repeated.stdout, /No documentation changes/);
});

test('import preview shows changed files and pages and leaves the working copy alone', async t => {
  const { run, source, repo, registry, mirror } = await fixture(t, { site: true });
  const guide = path.join(source, 'docs', 'player-guide.md');
  const page = path.join(repo, 'src/content/docs/player-guides/custom-server-plugins/shopchest/index.md');
  const watched = [registry, page, path.join(mirror, 'docs', 'player-guide.md'), path.join(mirror, 'SYNCED_FROM.md')];
  const snapshot = () => Promise.all(watched.map(file => readFile(file, 'utf8')));
  const before = await snapshot();
  await writeFile(guide, await readFile(guide, 'utf8') + '\nA preview tip.\n');
  const result = run('--import', '--source', source, '--preview');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Previewing shopchest/);
  assert.doesNotMatch(result.stdout, /Synced shopchest|Updated shopchest/);
  assert.match(result.stdout, /~ shopchest\/docs\/player-guide.md/);
  assert.match(result.stdout, /~ player-guides\/custom-server-plugins\/shopchest\/index.md/);
  assert.deepEqual(await snapshot(), before);
});

test('invalid sources are identified and block changed sync before any earlier mirror is replaced', async t => {
  const { run, source, repo, registry, mirror } = await fixture(t);
  const config = JSON.parse(await readFile(registry));
  config.projects.push(
    { ...config.projects[0], id: 'mismatch', defaultSource: '../ShopChest' },
    { ...config.projects[0], id: 'missing-plugin', defaultSource: '../absent' },
  );
  await writeFile(registry, JSON.stringify(config));
  const before = await readFile(path.join(mirror, 'README.md'), 'utf8');
  await writeFile(path.join(source, 'docs/public-readme.md'), 'Pending changes');
  const rejected = run('--changed');
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /mismatch\s+invalid.*does not match/);
  assert.match(rejected.stdout, /missing-plugin\s+missing/);
  assert.match(rejected.stdout, /1 changed, 0 current, 1 missing, 1 invalid/);
  assert.match(rejected.stdout, /npm run docs:preview -- --project shopchest/);
  assert.equal(await readFile(path.join(repo, 'project-docs', 'shopchest', 'README.md'), 'utf8'), before);
});

test('default preview lists player command additions and removals without changing the published catalogue', async t => {
  const { run, source, repo } = await fixture(t, { site: true });
  const baseline = run('--project', 'shopchest', '--generate');
  assert.equal(baseline.status, 0, baseline.stderr);
  const catalogue = path.join(repo, 'public', 'commands.json');
  const originalCommands = await readFile(catalogue, 'utf8');
  const guide = path.join(source, 'docs', 'player-guide.md');
  await writeFile(guide, (await readFile(guide, 'utf8')).replaceAll('/shops limits', '/shops offers'));
  const result = run('--preview');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /\+ \/shops offers /);
  assert.match(result.stdout, /- \/shops limits /);
  assert.equal(await readFile(catalogue, 'utf8'), originalCommands);
});

test('changed sync refuses an incomplete source before touching the published guide', async t => {
  const { run, source, mirror } = await fixture(t);
  const mirroredGuide = path.join(mirror, 'docs', 'player-guide.md');
  const before = await readFile(mirroredGuide, 'utf8');
  await rm(path.join(source, 'docs', 'player-guide.md'));
  const rejected = run('--changed');
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /shopchest\s+invalid.*Player guide is missing/);
  assert.equal(await readFile(mirroredGuide, 'utf8'), before);
});

test('all-source sync requires every checkout before replacing the first mirror', async t => {
  const { run, source, mirror, registry } = await fixture(t);
  const config = JSON.parse(await readFile(registry));
  config.projects.push({ ...config.projects[0], id: 'absent', defaultSource: '../absent' });
  await writeFile(registry, JSON.stringify(config));
  const readme = path.join(mirror, 'README.md');
  const before = await readFile(readme, 'utf8');
  await writeFile(path.join(source, 'docs/public-readme.md'), 'Pending changes');
  const result = run('--all');
  assert.notEqual(result.status, 0);
  assert.equal(await readFile(readme, 'utf8'), before);
});
