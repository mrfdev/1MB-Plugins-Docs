import { test, expect } from '@playwright/test';

for (const [id, title, command] of [
  ['1mb-xrayhunter', '1MB-XRayHunter Guide', '/xrayhunter info'],
  ['plotmarkers', 'PlotMarkers Guide', '/plotmarkers status'],
]) {
  test(`${title} opens from the plugin link and the command directory`, async ({ page }) => {
    const alias = `/custom-server-plugins/${id}/`;
    const guide = '/player-guides' + alias;
    await page.goto(alias);
    await expect(page).toHaveURL(guide);
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
    await expect(page.getByRole('main')).toContainText(command);
    await expect(page.getByRole('main').getByRole('link', { name: 'Technical overview', exact: true }).first())
      .toHaveAttribute('href', `https://github.com/mrfdev/1MB-Plugins-Docs/blob/main/project-docs/${id}/README.md`);

    await page.goto('/player-guides/commands/?q=' + encodeURIComponent(command));
    const directory = page.getByRole('region', { name: 'Command directory' });
    const copy = page.getByRole('button', { name: 'Copy ' + command, exact: true });
    const result = directory.getByRole('row').filter({ has: copy });
    await result.getByRole('button').click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(command);
    await result.getByRole('link').first().click();
    await expect(page).toHaveURL(guide);
  });
}

test('players can go from the home page to Bedrock setup or a price lookup', async ({ page }) => {
  await page.goto('/');
  const home = page.getByRole('main');
  await expect(home.getByRole('link', { name: /Check item prices/i })).toHaveAttribute('href', /price-catalogue\/$/);
  await home.getByRole('link', { name: 'Bedrock setup' }).click();
  await expect(page.getByRole('main')).toContainText('19132');
  await expect(page.getByText('Edit source guide')).toHaveAttribute('href', /edit\/main\/catalog\/other-server-features\/bedrock-access\/player-guide.md$/);
  await expect(page.getByText('Report a problem')).toHaveAttribute('href', /issues\/new\?.+bedrock-access/i);
});

test('search finds a purpose and alias, shares a feature filter and copies a real example', async ({ page }) => {
  await page.goto('/player-guides/commands/');
  const directory = page.getByRole('region', { name: 'Command directory' });
  const query = directory.getByRole('searchbox');
  await query.fill('/recordingmode');
  await expect(directory.locator('tbody')).toContainText('/recording');
  await query.fill('normal inventory');
  await directory.getByRole('combobox', { name: 'Feature', exact: true }).selectOption({ label: 'AutoSell' });
  await expect(directory.locator('tbody')).toContainText('/autosell preview');
  await directory.getByRole('button', { name: 'Copy /autosell preview', exact: true }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('/autosell preview');
  await directory.getByRole('button', { name: 'Copy link' }).click();
  const url = await page.evaluate(() => navigator.clipboard.readText());
  expect(new URL(url).searchParams.get('feature')).toBe('AutoSell');
  await page.goto(url);
  await expect(query).toHaveValue('normal inventory');
  await expect(directory.locator('tbody')).toContainText('/autosell preview');
  await query.fill('no-such-command');
  await expect(directory).toContainText('No commands match');
  await directory.getByRole('button', { name: 'Reset filters' }).click();
  await expect(query).toHaveValue('');
  await directory.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page).toHaveURL(/page=2/);
});

test('phone users see stacked commands and can follow related guides', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/player-guides/commands/?q=autosell+preview');
  await expect(page.locator('.command-index-table tbody tr').first()).toHaveCSS('display', 'block');
  await expect(page.getByRole('button', { name: 'Copy /autosell preview', exact: true })).toBeVisible();
  const purpose = page.locator('.command-index-table td[data-label="What it does"]').first();
  expect(await purpose.evaluate(cell => getComputedStyle(cell, '::before').content)).toBe('none');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.locator('.command-index-table').getByRole('link', { name: 'AutoSell' }).first().click();
  const links = page.getByRole('navigation', { name: 'Related guides' });
  await links.getByText('Check item prices').click();
  await expect(page).toHaveURL(/price-catalogue\/$/);
});

test('the entire command index remains readable without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto('/player-guides/commands/');
  await expect(page.locator('.command-index-table')).toContainText('/autosell preview');
  await expect(page.getByRole('searchbox')).toHaveCount(0);
  await page.close();
});

test('the task shown in the search hint finds a command and its feature guide', async ({ page }) => {
  await page.goto('/player-guides/commands/?q=lock+a+chest');
  const results = page.locator('.command-index-table');
  await expect(results.getByRole('button', { name: 'Copy /lock', exact: true })).toBeVisible();
  await results.getByRole('link', { name: 'Bolt', exact: true }).first().click();
  await expect(page.getByRole('button', { name: 'Copy /lock', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /Copy .*<player>/ })).toHaveCount(0);
  await page.getByRole('link', { name: 'All Bolt commands' }).click();
  await expect(page.getByRole('combobox', { name: 'Feature', exact: true })).toHaveValue('Bolt');
});
