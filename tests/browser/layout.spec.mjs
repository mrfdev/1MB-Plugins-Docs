import { test, expect } from '@playwright/test';

for (const [width, colorScheme] of [[1440, 'light'], [360, 'dark']]) {
  test(`home and command directory fit a ${width}px screen in ${colorScheme} mode`, async ({ page }, testInfo) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({ width, height: 930 });

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'What would you like to do?' })).toBeVisible();
    await expect(page.locator('.site-title span')).toBeVisible();
    expect(await page.locator('.site-title span').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    if (await page.locator('.recent').count()) {
      await expect(page.locator('.recent time').first()).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
    }
    await page.screenshot({ path: testInfo.outputPath('home.png') });

    await page.goto('/player-guides/commands/?q=autosell+preview');
    const directory = page.getByRole('region', { name: 'Command directory' });
    await expect(directory.getByRole('button', { name: 'Copy /autosell preview', exact: true })).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.screenshot({ path: testInfo.outputPath('commands.png') });
    expect(errors).toEqual([]);
  });
}
