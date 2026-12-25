import { expect, test } from '@playwright/test';

test.use({ launchOptions: {
  executablePath: process.env.LAPTOP_CHROMIUM,
  args: ['--enable-unsafe-swiftshader'],
} });

test('overview loads on request and preserves selection across views', async ({ page }) => {
  const models: string[] = [];
  page.on('request', request => {
    if (request.url().endsWith('.glb')) models.push(request.url());
  });
  await page.goto('./#/viewer');
  await page.getByRole('button', { name: 'Keyboard' }).click();
  await expect(page.getByRole('img')).toHaveAccessibleName(/Keyboard/);
  expect(models).toHaveLength(0);
  await page.getByText('Open 3D').click();
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAccessibleName(/Orbit laptop/);
  await expect.poll(async () => canvas.evaluate(c => c.clientWidth)).toBeGreaterThan(100);
  await canvas.press('ArrowRight');
  await canvas.press('+');
  const slider = page.getByRole('slider');
  await slider.press('End');
  await expect(slider).toHaveValue('100');
  await page.getByText('Reset view').click();
  await expect(slider).toHaveValue('0');
  await expect(page.getByRole('link', { name: 'Explore keyboard' })).toBeVisible();
  await canvas.evaluate(c => c.dispatchEvent(new Event('webglcontextlost', { cancelable: true })));
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByRole('img')).toHaveAccessibleName(/Keyboard/);
  await page.getByText('Explore keyboard').click();
  await expect(page).toHaveURL(/#\/explore\/keyboard$/);
});

test('a missing model leaves the diagram usable', async ({ page }) => {
  await page.route('**/overview.glb', route => route.fulfill({ status: 404 }));
  await page.goto('./#/viewer');
  await page.getByText('Open 3D').click();
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('button', { name: 'Touchpad' }).click();
  await expect(page.getByRole('img')).toHaveAccessibleName(/Touchpad/);
});

test('internal studies load independently and selection survives fallback', async ({ page }) => {
  const models: string[] = [];
  page.on('request', request => {
    if (request.url().endsWith('.glb')) models.push(request.url());
  });
  await page.goto('./#/viewer');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Internal parts').click();
  await button('Fan').press('Enter');
  await expect(page.getByRole('img')).toHaveAccessibleName(/Fan/);
  expect(models).toHaveLength(0);
  await button('Open 3D').click();
  await expect(page.locator('canvas')).toHaveAccessibleName(/Orbit laptop/);
  expect(models.every(url => url.endsWith('/studies.glb'))).toBe(true);
  await button('Isolate selection').click();
  await button('Hard drive').click();
  await expect(page.getByRole('link', { name: 'Explore hard drive' })).toBeVisible();
  await button('Show all parts').click();
  await page.getByRole('slider').press('End');
  await button('Reset view').click();
  await expect(page.getByRole('slider')).toHaveValue('0');
  await button('2D diagram').click();
  await expect(page.getByRole('img')).toHaveAccessibleName(/Hard drive/);
  await button('Exterior').click();
  await button('Open 3D').click();
  await expect(page.locator('canvas')).toHaveAccessibleName(/Orbit laptop/);
  await button('Internal parts').click();
  await expect(page.locator('canvas')).toHaveAccessibleName(/Orbit laptop/);
  await expect(button('Processor')).toHaveAttribute('aria-pressed', 'true');
});
