import { expect, test } from '@playwright/test';

for (const engineering of [false, true]) {
  const mode = engineering ? 'engineering' : 'beginner';
  test('startup decisions and Windows handoff in ' + mode, async ({ page }) => {
    test.setTimeout(90000);
    await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
    await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
    await page.goto('./#/simulate/power?mode=' + mode);
    const press = (name: string) => page.getByRole('button', { name, exact: true }).press('Enter');
    const live = page.locator('[aria-live=polite]');
    const stage = (number: number) => page.getByRole('heading', { name: 'Step ' + number, exact: true });
    const continuation = page.getByRole('link', { name: /Continue to power-on/ });
    await press('Next step');
    await press('Unplug with empty battery');
    await expect(continuation).toHaveCount(0);
    await press('Back one step');
    await press('Keep plugged in');
    await press('Next step');
    await press('Next step');
    await continuation.press('Enter');
    await expect(page).toHaveURL(new RegExp('/simulate/startup\\?mode=' + mode + '$'));
    await expect(stage(1)).toBeVisible();
    await press('Play');
    await page.clock.runFor(4000);
    await expect(stage(2)).toBeFocused();
    await expect(live).toContainText('POST');
    await press(engineering ? 'POST halts' : 'Checks stop');
    await expect(live).toContainText(engineering ? 'No Windows code ran' : 'before the laptop looked');
    await press('Back one step');
    await press(engineering ? 'POST completes' : 'Checks pass');
    await expect(live).toContainText('UEFI');
    await press(engineering ? 'No usable boot entry' : 'No usable startup option');
    await expect(live).toContainText(engineering ? 'Drive detection' : 'never started');
    await press('Back one step');
    await press(engineering ? 'Boot option resolves' : 'Find Windows startup files');
    await expect(live).toContainText('Windows Boot Manager');
    await press('Play');
    await press('Pause');
    await page.clock.runFor(8000);
    await expect(stage(4)).toBeVisible();
    await press('Play');
    const milestones = engineering
      ? ['winload.efi', 'ExitBootServices()', 'Session Manager']
      : ['copies the kernel', 'Control passes', 'before sign-in'];
    for (const [index, text] of milestones.entries()) {
      await page.clock.runFor(4000);
      await expect(live).toContainText(text);
      await expect(stage(5 + index)).toBeVisible();
      await expect(page.locator('[data-focus=primary]')).toHaveCount(1);
    }
    await expect(stage(7)).toBeFocused();
    await press('Reveal answer');
    await page.getByRole('link', { name: engineering ? 'Beginner' : 'Engineering', exact: true }).press('Enter');
    await expect(page.locator('#lab-answer')).toContainText(engineering ? 'startup files' : 'bootmgfw.efi');
    await page.locator('summary').press('Enter');
    await expect(page.locator('details li')).toHaveCount(7);
    await expect(page.locator('details')).not.toContainText(/POST halts|Checks stop|No usable/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await press('Reset simulation');
    await expect(stage(1)).toBeFocused();
    await expect(page.locator('details li')).toHaveCount(1);
  });
}
