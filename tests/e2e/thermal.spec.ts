import { test, expect } from '@playwright/test';

for (const mode of ['beginner', 'engineering']) {
  test('thermal comparisons and playback in ' + mode, async ({ page }) => {
    test.setTimeout(90000);
    await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
    await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
    await page.goto('./#/simulate?mode=' + mode);
    await page.getByRole('link', { name: 'CPU heat and cooling' }).press('Enter');
    const press = (name: string) => page.getByRole('button', { name, exact: true }).press('Enter');
    const readings = page.locator('[aria-live=polite] figure');
    const check = async (cpu: number, fins: number, power: number) => {
      await expect(readings).toContainText('CPU ' + cpu + ' · Reference ' + 2 * power);
      await expect(readings).toContainText('Heatsink fins ' + fins + ' · Reference ' + power);
      await expect(page.locator('[data-focus=primary]')).toHaveCount(1);
    };
    await press('Heavy workload');
    await press('Play');
    await press('Pause');
    await page.clock.runFor(8000);
    await expect(page.getByRole('heading', { name: 'Step 2' })).toBeVisible();
    await press('Play');
    await page.clock.runFor(4000);
    await expect(page.getByRole('heading', { name: 'Step 3' })).toBeFocused();
    await page.clock.runFor(8000);
    await press('Poor contact');
    await check(8, 2, 2);
    await press('Next step');
    await press('Restricted airflow');
    await check(12, 6, 2);
    await press('Next step');
    await press('Reveal answer');
    await page.getByRole('link', { name: mode === 'beginner' ? 'Engineering' : 'Beginner', exact: true }).press('Enter');
    await check(12, 6, 2);
    await expect(page.locator('#lab-answer')).toBeVisible();
    await expect(readings).toContainText(mode === 'beginner' ? 'CPU = 6 + 2 × 3 = 12' : 'Higher means warmer');
    await press('Back one step');
    await press('Back one step');
    await press('Clear airflow');
    await check(8, 2, 2);
    await page.locator('summary').press('Enter');
    await expect(page.locator('details')).not.toContainText('Restricted airflow');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await press('Play');
    await press('Reset simulation');
    await page.clock.runFor(8000);
    await check(2, 1, 1);
    await press('Light workload');
    await press('Next step');
    await press('Good contact');
    await press('Next step');
    await press('Restricted airflow');
    await check(4, 3, 1);
    await press('Next step');
    await expect(page.getByRole('heading', { name: 'Self-check' })).toBeVisible();
  });
}
