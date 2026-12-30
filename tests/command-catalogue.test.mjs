import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parseFragment } from 'parse5';

const playerPage = name => readFile(new URL(`../src/content/docs/player-guides/${name}`, import.meta.url), 'utf8');

test('player commands exclude testing, moderation and management actions while keeping reviewed exceptions', async () => {
  const index = await playerPage('commands.mdx');
  for (const command of [
    '/cmidb', '/cmirecorder', '/cmievents', '/warpaudit', '/cmdcosts', '/cmiconfig', '/consolenoise',
    '/economyguardian', '/exchange set', '/exchange toggle', '/pvp on &lt;player', '/hd edit',
    '/xrayer suspicion', '/xlu compare', '/xrayhunter lookup',
  ]) {
    assert.ok(!index.includes(`<code>${command}`), command);
  }
  for (const command of ['/_antifire info', '/potions', '/exchange', '/pvp on', '/xrayer info', '/xlu info']) {
    assert.ok(index.includes(`<code>${command}</code>`), command);
  }
  assert.match(await playerPage('plugins/cmidatabase.mdx'), /\/cmidb status/);
  assert.doesNotMatch(await playerPage('plugins/exchange.mdx'), /\/exchange (?:set|toggle) /);
});

test('command tables use the documented purpose and example, regardless of audience and notes columns', async () => {
  const index = await playerPage('commands.mdx');
  for (const page of [index, await playerPage('plugins/autosell.mdx')]) {
    assert.ok(page.includes("Shows what would sell from the player's normal inventory right now."));
    assert.ok(!/<td>(?:Player(?:\/console)?|Anyone|Everyone)<\/td>/i.test(page));
    assert.ok(page.includes('<code>/autosell trigger full</code>'));
    assert.ok(!page.includes('/autosell trigger example'));
  }
  assert.ok(index.includes('<code>/buy search oak log</code>'));
  assert.ok(index.includes('<code>/ah sell 16 800</code>'));
  assert.ok(index.includes('Shows the plugin introduction, docs URL, and installed version/build.'));
});

test('player commands in lists remain discoverable alongside commands in tables', async () => {
  const index = (await playerPage('commands.mdx')).replaceAll('<wbr />', '');
  for (const command of [
    '/shops search [buy|sell] &lt;item|held|category:all&gt; [filters] [page]',
    '/shops profile featured &lt;add|remove|primary&gt; &lt;shop-id&gt;',
    '/shops inspect', '/shops help',
    '/shops create &lt;amount&gt; &lt;buy-price&gt; &lt;sell-price&gt;',
    '/mcmmore skills', '/floatie progress', '/xrayhunter info',
  ]) {
    assert.ok(index.includes(`<code>${command}</code>`), command);
  }
  assert.ok(!index.includes('<code>/xrayhunter teleport'));
});

test('commands.json and the static index publish the same player commands, links, aliases and examples', async () => {
  const { schemaVersion, commands } = JSON.parse(await readFile(new URL('../public/commands.json', import.meta.url), 'utf8'));
  assert.equal(schemaVersion, 1);
  const markdown = await playerPage('commands.mdx');
  // Parse only the static HTML table. MDX components may wrap it.
  const index = parseFragment(markdown.match(/<table\b[^>]*command-index-table[^>]*>[\s\S]*?<\/table>/)[0]);
  const children = (node, tag) => node.childNodes.filter(child => child.tagName === tag);
  const attr = (node, name) => node.attrs.find(attribute => attribute.name === name)?.value;
  const text = node => node.value ?? node.childNodes.map(text).join('');
  const table = children(index, 'table')[0];
  const rows = children(children(table, 'tbody')[0], 'tr');
  assert.equal(rows.length, commands.length);
  for (const [i, row] of rows.entries()) {
    const [feature, command, description, example] = children(row, 'td');
    const href = attr(children(feature, 'a')[0], 'href');
    const item = commands[i];
    assert.equal(item.audience, 'player');
    assert.equal(item.command, text(command));
    assert.equal(item.feature, text(feature));
    assert.equal(item.guide, new URL(href, 'https://docs.1moreblock.com/player-guides/commands/').pathname);
    assert.equal(item.description, text(description));
    assert.equal(item.example, children(example, 'code').length ? text(example) : null);
    assert.equal(attr(row, 'data-category'), item.category);
    assert.equal(attr(row, 'data-aliases'), item.aliases.join(' '));
    assert.ok(item.relatedGuides.every(path => path.startsWith('/player-guides/') && path !== item.guide));
  }
  const find = command => commands.find(item => item.command === command);
  assert.equal(find('/next').guide, '/player-guides/next-and-guidance/');
  assert.equal(find('/guidance').guide, '/player-guides/next-and-guidance/');
  assert.ok(find('/market').aliases.includes('/ah'));
  assert.ok(find('/recording').aliases.includes('/recordingmode'));
  assert.ok(find('/autosell preview').relatedGuides.includes('/player-guides/custom-server-plugins/1mb-shopgui-plus/price-catalogue/'));
  assert.equal(find('/buy').category, 'Custom Server Plugins');
  assert.equal(find('/market').category, 'Other Server Features');
});

test('examples use real arguments or stay empty if players must supply a value', async () => {
  const { commands } = JSON.parse(await readFile(new URL('../public/commands.json', import.meta.url), 'utf8'));
  for (const { command, example } of commands) {
    if (example === null) continue;
    assert.match(example, /^\//, command);
    assert.doesNotMatch(example, /\bexample\b|[<>\[\]|]/i, command);
  }
  const example = prefix => commands.find(item => item.command.startsWith(prefix)).example;
  assert.equal(example('/market sell <quantity>'), '/ah sell 16 800');
  assert.equal(example('/shops search '), '/shops search stone_bricks');
  assert.equal(example('/shops profile ['), '/shops profile');
  assert.equal(example('/afkshrine tools claim'), null);
  assert.equal(example('/mobhat mob'), '/mobhat mob rabbit');
  assert.equal(example('/passport stats'), '/passport stats warp');
  assert.equal(example('/gathering info <type>'), '/gathering info campfire');
  assert.equal(example('/<skill>'), '/mining');
  assert.equal(example('/trust <player>'), null);
  assert.doesNotMatch(await playerPage('plugins/passportdiscovery.mdx'), /\/passport stats oneblock/);
});

test('alternative commands from a single table cell can be copied separately', async () => {
  const { commands } = JSON.parse(await readFile(new URL('../public/commands.json', import.meta.url), 'utf8'));
  for (const command of ['/xmastree menu', '/xmastree gui']) {
    const row = commands.find(item => item.command === command);
    assert.equal(row?.example, command);
    assert.match(row.description, /guide menu/);
  }
  assert.ok(!commands.some(item => / or \//.test(item.example)));
});

test('quick starts check your own status and avoid repeating the same command', async () => {
  const quickStart = async slug => (await playerPage(`plugins/${slug}.mdx`)).split('## Quick Start')[1].split('## Commands')[0];
  assert.match(await quickStart('discordchat'), /`\/discordchat status`/);
  assert.equal((await quickStart('passportdiscovery')).match(/`\/passport info`/g).length, 1);
});

test('descriptions explain the player action in search results and feature tables', async () => {
  const { commands } = JSON.parse(await readFile(new URL('../public/commands.json', import.meta.url), 'utf8'));
  for (const [command, topic] of [
    ['/visit <player>', /teleport/i],
    ['/afkshrine upgrades', /spear.*shield/i],
    ['/collect submit', /hotbar/i],
    ['/oneblock menu', /OneBlock/],
    ['/todo undo <id>', /reopen/i],
    ['/refer cancel', /sent/i],
    ['/dropparty claim', /party world/i],
    ['/journeymap status', /playtime/i],
    ['/votetokens tools', /item/i],
  ]) {
    const item = commands.find(row => row.command === command);
    assert.match(item.description, topic, command);
    if (item.feature === 'PlayerTodo') assert.ok((await playerPage('plugins/todo.mdx')).includes(item.description));
  }
  for (const { command, description } of commands) {
    assert.doesNotMatch(description, /Runs the .+ action\.|with the value you provide|entry point|Opens or shows the main .+ player view/, command);
  }
});

test('TradeMe lets players request and respond to trades without listing trade management actions', async () => {
  const { commands } = JSON.parse(await readFile(new URL('../public/commands.json', import.meta.url), 'utf8'));
  const trade = commands.filter(row => row.guide === '/player-guides/other-server-features/trade-me/');
  assert.deepEqual(trade.map(row => row.command).sort(), [
    '/trade', '/trade <player>', '/trade accept', '/trade block <player>', '/trade deny', '/trade toggle',
  ]);
});
