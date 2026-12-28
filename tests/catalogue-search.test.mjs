import assert from 'node:assert/strict';
import test from 'node:test';
import { catalogueLink, cataloguePage, filterPriceListings, readCatalogueSearch } from '../src/lib/catalogue-search.mjs';

test('players can search shop prices by the displayed material name or Minecraft key', () => {
  const iron = { item: { material: 'IRON_INGOT' }, listing: { shop: 'Metals' } };
  const gold = { item: { material: 'GOLD_BLOCK' }, listing: { command: '/buy blocks' } };
  const absent = { item: { material: 'RAW_IRON' }, listing: null };
  const rows = [iron, gold, absent];
  for (const q of ['Iron Ingot', 'IRON_INGOT', ' iron  ingot ', 'metals']) {
    assert.deepEqual(filterPriceListings(rows, q), [iron], q);
  }
  assert.deepEqual(filterPriceListings(rows, '/buy blocks'), [gold]);
  assert.deepEqual(filterPriceListings(rows, 'iron', 'all'), [iron, absent]);
  assert.deepEqual(filterPriceListings(rows, 'iron', 'unlisted'), [absent]);
  assert.deepEqual(filterPriceListings(rows, 'raw iron'), []);
});

test('a shared catalogue search restores filters and page without changing other URL parameters', () => {
  const fields = { q: null, listings: ['listed', 'all', 'unlisted'], size: ['50', '25', '100'] };
  const href = 'https://docs.1moreblock.com/catalogue/?from=guide#prices';
  const search = { q: 'iron ingot', listings: 'all', size: '25', page: 2 };
  const link = catalogueLink(href, fields, search);
  assert.equal(link, 'https://docs.1moreblock.com/catalogue/?from=guide&q=iron+ingot&listings=all&size=25&page=2#prices');
  assert.deepEqual(readCatalogueSearch(link, fields), search);
  const defaults = { q: '', listings: 'listed', size: '50', page: 1 };
  assert.equal(catalogueLink(link, fields, defaults), href);
  assert.deepEqual(readCatalogueSearch(href, fields), defaults);
});

test('marketplace links accept encoded owner names but ignore unknown options and invalid pages', () => {
  const fields = { q: null, owner: null, availability: ['ALL', 'UNCHECKED'], size: ['20', '40', '80'] };
  const href = 'https://docs.1moreblock.com/marketplace/';
  const search = { q: 'OAK_LOG', owner: 'A & B #2', availability: 'UNCHECKED', size: '40', page: 3 };
  assert.deepEqual(readCatalogueSearch(catalogueLink(href, fields, search), fields), search);
  for (const page of ['0', '-1', 'Infinity', '1.2', '1e3', '9007199254740992']) {
    const invalid = href + '?owner=Alice&availability=unknown&size=0&page=' + page;
    assert.deepEqual(readCatalogueSearch(invalid, fields), {
      q: '', owner: 'Alice', availability: 'ALL', size: '20', page: 1,
    });
  }
});

test('a saved page still opens when a later snapshot has fewer or no rows', () => {
  const rows = Array.from({ length: 41 }, (_, index) => index + 1);
  assert.deepEqual(cataloguePage(rows, { page: 9, size: '20' }), { page: 3, pages: 3, rows: [41] });
  assert.deepEqual(cataloguePage([], { page: 9, size: '20' }), { page: 1, pages: 1, rows: [] });
});
