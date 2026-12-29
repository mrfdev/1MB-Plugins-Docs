import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const guides = '/player-guides/custom-server-plugins/';
const prices = guides + '1mb-shopgui-plus/price-catalogue/';
const marketplace = guides + 'shopchest/marketplace-snapshot/';

test('the price summary counts shops with listings and identifies Worth-only materials', async ({ page }) => {
  await page.goto(prices);
  const catalogue = page.locator('.price-catalogue');
  const url = await catalogue.getAttribute('data-catalogue-url');
  const response = await page.request.get(url);
  const data = await response.json();
  const listed = data.items.flatMap(item => item.listings.filter(offer => offer.publishable));
  const shopCount = new Set(listed.map(offer => offer.shop)).size;
  const worthOnly = data.items.filter(item => item.cmiWorthPerItem != null && !item.publishableListingCount);
  const summary = catalogue.locator('.catalogue-summary');
  await expect(summary).toContainText(`${listed.length.toLocaleString('en-US')} buy locations in ${shopCount.toLocaleString('en-US')} shops`);
  await expect(summary).toContainText(`${worthOnly.length.toLocaleString('en-US')} have no /buy listing`);
  await catalogue.getByRole('combobox', { name: 'Listings' }).selectOption('unlisted');
  await expect(catalogue.locator('[data-summary]')).toContainText(worthOnly.length.toLocaleString('en-US'));
  await expect(catalogue.locator('tbody tr').first()).toContainText('No /buy location');
});

for (const [url, id, file] of [
  [prices, '1mb-shopgui-plus', 'price-catalogue'],
  [marketplace, 'shopchest', 'marketplace-snapshot'],
]) {
  test(`${id} serves the reviewed JSON and CSV together`, async ({ page }) => {
    await page.goto(url);
    const catalogue = page.locator('.catalogue');
    const jsonUrl = await catalogue.getAttribute(id === 'shopchest' ? 'data-snapshot-url' : 'data-catalogue-url');
    const csvUrl = await catalogue.getByRole('link', { name: 'Download CSV' }).getAttribute('href');
    for (const [type, href] of [['json', jsonUrl], ['csv', csvUrl]]) {
      expect(href).toBe(`/catalogues/${id}/${file}.${type}`);
      const source = new URL(`../../project-docs/${id}/docs/catalogue/${file}.${type}`, import.meta.url);
      const response = await page.request.get(href);
      expect(response.status()).toBe(200);
      expect((await response.body()).equals(await readFile(source)), href).toBe(true);
    }
  });
}

test('shop prices find displayed names and retain the search in a copied link', async ({ page }) => {
  await page.goto(prices);
  const catalogue = page.locator('.price-catalogue');
  const query = catalogue.getByRole('searchbox');
  const listing = catalogue.getByRole('cell', { name: 'IRON INGOT', exact: true }).first();
  await query.fill('iron ingot');
  await expect(listing).toBeVisible();
  await catalogue.getByRole('combobox', { name: 'Listings' }).selectOption('all');
  await catalogue.getByLabel('Rows per page').selectOption('25');
  await catalogue.getByRole('button', { name: 'Copy link' }).click();
  await expect(catalogue.getByRole('button', { name: 'Link copied' })).toBeVisible();
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(link).toBe(page.url());
  expect(Object.fromEntries(new URL(link).searchParams)).toEqual({ q: 'iron ingot', listings: 'all', size: '25' });
  await catalogue.getByRole('button', { name: 'Reset filters' }).click();
  await expect(page).toHaveURL(prices);
  await page.goto(link);
  await expect(query).toHaveValue('iron ingot');
  await expect(listing).toBeVisible();
  await query.fill('IRON_INGOT');
  await expect(listing).toBeVisible();
  await query.fill('missing item for search test');
  await expect(catalogue.locator('tbody')).toHaveText(/No catalogue rows/);
  await expect(catalogue.getByRole('button', { name: 'Next' })).toBeDisabled();
});

test('marketplace restores a page, then resets it on item or owner search', async ({ page }) => {
  await page.goto(marketplace + '?size=40&page=2');
  const catalogue = page.locator('.marketplace-snapshot');
  const pageNumber = catalogue.locator('[data-page]');
  await expect(pageNumber).toHaveText(/^Page 2 of /);
  await expect(catalogue.getByLabel('Rows per page')).toHaveValue('40');
  await catalogue.getByRole('button', { name: 'Previous' }).click();
  await expect(pageNumber).toHaveText(/^Page 1 of /);
  await catalogue.getByRole('button', { name: 'Next' }).click();
  await expect(pageNumber).toHaveText(/^Page 2 of /);
  const owner = catalogue.getByLabel('Search by shop owner');
  await owner.fill('Example Player');
  await expect(pageNumber).toHaveText(/^Page 1 of /);
  await catalogue.getByLabel('Search by item').fill('stone bricks');
  await catalogue.getByLabel('Availability when captured').selectOption('UNCHECKED');
  await page.reload();
  await expect(owner).toHaveValue('Example Player');
  await expect(catalogue.getByLabel('Search by item')).toHaveValue('stone bricks');
  await expect(catalogue.getByLabel('Availability when captured')).toHaveValue('UNCHECKED');
  await expect(catalogue.locator('[data-stale-warning]')).toContainText('prices and stock may have changed');
});

test('catalogue rows have readable labels and fit on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const route of [prices, marketplace]) {
    await page.goto(route);
    const catalogue = page.locator('.catalogue');
    const secondCell = catalogue.locator('tbody td').nth(1);
    await expect(secondCell).toBeVisible();
    const heading = await catalogue.locator('th').nth(1).textContent();
    expect(await secondCell.evaluate((cell) => getComputedStyle(cell, '::before').content)).toBe(JSON.stringify(heading));
    expect(await catalogue.evaluate((section) => section.scrollWidth <= section.clientWidth)).toBe(true);
  }
});

test('a failed price download leaves a clear error and CSV fallback', async ({ page }) => {
  await page.route('**/price-catalogue.json', (route) => route.abort());
  await page.goto(prices);
  const catalogue = page.locator('.price-catalogue');
  await expect(catalogue.getByRole('alert')).toBeVisible();
  await expect(catalogue.getByRole('link', { name: 'Download CSV' })).toHaveAttribute('href', /price-catalogue\.csv$/);
  await expect(catalogue.getByRole('searchbox')).toBeDisabled();
});
