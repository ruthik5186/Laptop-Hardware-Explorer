import { expect, test } from '@playwright/test';

const cases = [
  { title: 'Power flow', steps: 1, fault: 'Unplug with empty battery', stopped: 'cannot keep running',
    paths: ['Keep plugged in', 'Unplug with battery available'], result: 'Ryzen 3 3250U' },
  { title: 'Data flow', steps: 2, fault: 'Simulate read error', stopped: 'cannot treat',
    paths: ['Read succeeds'], result: 'slot completion' },
];

for (const flow of cases) {
  test(flow.title + ' pauses, branches, resets and completes by keyboard', async ({ page }) => {
    await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
    await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
    await page.goto('./#/simulate');
    await page.getByRole('link', { name: flow.title }).press('Enter');
    const press = (name: string) => page.getByRole('button', { name, exact: true }).press('Enter');
    const step = (number: number) => page.getByRole('heading', { name: 'Step ' + number });
    const live = page.locator('[aria-live=polite]');
    await expect(step(1)).toBeVisible();
    await press('Play');
    await press('Pause');
    await page.clock.runFor(9000);
    await expect(step(1)).toBeVisible();
    await press('Play');
    for (let i = 1; i <= flow.steps; i++) {
      await page.clock.runFor(4000);
      await expect(step(i + 1)).toBeVisible();
    }
    await page.clock.runFor(8000);
    await expect(step(flow.steps + 1)).toBeFocused();
    await press(flow.fault);
    await expect(live).toContainText(flow.stopped);
    await press('Back one step');
    await expect(step(flow.steps + 1)).toBeFocused();
    for (const path of flow.paths) {
      await press(path);
      await press('Play');
      await page.getByRole('link', { name: 'Engineering', exact: true }).press('Enter');
      for (let i = flow.steps + 3; i <= 5; i++) {
        await page.clock.runFor(4000);
        await expect(step(i)).toBeVisible();
      }
      await expect(live).toContainText(flow.result);
      await expect(page.locator('[data-focus=primary]')).toHaveCount(1);
      await press('Reveal answer');
      await expect(page.locator('#lab-answer')).toBeVisible();
      await page.locator('summary').press('Enter');
      await expect(page.locator('details')).toContainText(path);
      await expect(page.locator('details')).not.toContainText(flow.fault);
      await page.locator('summary').press('Enter');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await press('Reset simulation');
      await expect(step(1)).toBeFocused();
      await expect(page.locator('details li')).toHaveCount(1);
      await page.getByRole('link', { name: 'Beginner', exact: true }).press('Enter');
      for (let i = 0; i < flow.steps; i++) await press('Next step');
    }
    await press(flow.paths[0]!);
    await press('Play');
    await press('Reset simulation');
    await page.clock.runFor(12000);
    await expect(step(1)).toBeFocused();
  });
}
