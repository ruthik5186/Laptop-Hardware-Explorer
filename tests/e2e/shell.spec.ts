import { expect, test } from '@playwright/test';

test('loads a hash deep link under the Pages base and navigates by keyboard', async ({ page }) => {
  await page.goto('./#/lab/memory-read?mode=engineering');
  await expect(page.getByRole('heading', { name: 'Where does a missing value come from?' })).toBeVisible();
  await expect(page.getByText('Distinguish cache service, row activation and a DDR4 read burst.')).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Where does a missing value come from?' })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  const explore = page.getByRole('link', { name: 'Explore', exact: true });
  await explore.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'System memory' })).toBeVisible();
  await expect(page.getByRole('main')).toBeFocused();
  await expect(page).toHaveURL(/\/Laptop-Hardware-Explorer\/#\/explore\?mode=engineering$/);
});
