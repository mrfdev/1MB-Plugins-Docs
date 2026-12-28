import assert from 'node:assert/strict';
import test from 'node:test';
import { relatedGuides } from '../src/lib/guide-topics.mjs';

test('players can move between selling, shop prices and player shops without circular suggestions', () => {
  const sales = '/player-guides/plugins/autosell/';
  const prices = '/player-guides/custom-server-plugins/1mb-shopgui-plus/price-catalogue/';
  const market = '/player-guides/custom-server-plugins/shopchest/marketplace-snapshot/';
  const links = relatedGuides(sales).map(guide => guide.href);
  assert.ok(links.includes(prices) && links.includes(market));
  assert.ok(!links.includes(sales));
  assert.ok(relatedGuides(prices).some(guide => guide.href === sales));
  assert.deepEqual(relatedGuides('/staff-reference/'), []);
});

test('every command leads to a guide with at least one related next step', async () => {
  const { readFile } = await import('node:fs/promises');
  const { commands } = JSON.parse(await readFile('public/commands.json', 'utf8'));
  for (const { guide } of commands) {
    assert.ok(relatedGuides(guide).length, guide);
  }
});
