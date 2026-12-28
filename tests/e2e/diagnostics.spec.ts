import { expect, test } from '@playwright/test';
import { diagnostics } from '../../src/domain/diagnostics';

for (const mode of ['beginner', 'engineering'] as const) {
  const other = mode === 'beginner' ? 'engineering' : 'beginner';
  for (const item of diagnostics) {
    test(item.id + ' compares observations in ' + mode, async ({ page }) => {
      test.setTimeout(60000);
      await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
      await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
      await page.goto('./#/simulate?mode=' + mode);
      await page.getByRole('link', { name: item.title, exact: true }).press('Enter');
      const press = (name: string) => page.getByRole('button', { name, exact: true }).press('Enter');
      const live = page.locator('[aria-live=polite]');
      const changeMode = (name: string) => page.getByRole('link', { name: new RegExp('^' + name + '$', 'i') }).press('Enter');
      await expect(live).toContainText(item.symptom[mode]);
      await press('Play');
      await press('Pause');
      await page.clock.runFor(8000);
      await expect(live).toContainText(item.symptom[mode]);
      await press('Play');
      await page.clock.runFor(4000);
      await expect(page.getByRole('heading', { name: 'Step 2' })).toBeFocused();
      await page.clock.runFor(8000);
      await expect(live).toContainText(item.observe[mode]);
      expect(item.findings.length).toBeGreaterThanOrEqual(2);
      for (const finding of item.findings) {
        await press(finding.label[mode]);
        await expect(live).toContainText(finding.result[mode]);
        await expect(page.locator('[data-focus=primary]')).toHaveCount(1);
        await press('Reveal answer');
        await changeMode(other);
        await expect(live).toContainText(finding.result[other]);
        await expect(page.locator('#lab-answer')).toHaveText(item.answer[other]);
        await page.locator('summary').press('Enter');
        await expect(page.locator('details li')).toHaveCount(3);
        await expect(page.locator('details')).toContainText(finding.label[other]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        await changeMode(mode);
        await press('Back one step');
        await expect(page.locator('details')).not.toContainText(finding.label[mode]);
        await page.locator('summary').press('Enter');
      }
      await press('Reset simulation');
      await expect(page.getByRole('heading', { name: 'Step 1' })).toBeFocused();
      await expect(page.locator('details li')).toHaveCount(1);
    });
  }
}
