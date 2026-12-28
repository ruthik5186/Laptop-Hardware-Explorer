import { expect, test } from '@playwright/test';

// Exercise the deployed app with its own packaged models and no user files.
test.use({ launchOptions: {
  executablePath: process.env.LAPTOP_CHROMIUM,
  args: ['--enable-unsafe-swiftshader'],
} });

test('release viewer loads each compressed assembly and recovers from WebGL loss', async ({ page, baseURL }) => {
  test.setTimeout(120000);
  const failures: string[] = [];
  const models: string[] = [];
  page.on('pageerror', error => failures.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) failures.push(response.url());
    if (response.url().includes('/models/')) models.push(response.url());
  });
  await page.goto('./#/viewer');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const canvas = page.locator('canvas');
  await expect(button('Open 3D')).toBeVisible();
  expect(models).toEqual([]);
  for (const file of ['overview.glb.gz.bin', 'studies.glb.gz.bin']) {
    const url = baseURL + 'models/' + file;
    const loaded = page.waitForResponse(url);
    const start = await page.evaluate(() => performance.now());
    await button(file.startsWith('overview') ? 'Open 3D' : 'Internal parts').press('Enter');
    const response = await loaded;
    expect(response.ok()).toBe(true);
    await expect(canvas).toHaveAccessibleName(/Orbit laptop/, { timeout: 30000 });
    await expect(page.getByRole('status')).toHaveCount(0, { timeout: 30000 });
    await expect.poll(() => canvas.evaluate((c: HTMLCanvasElement) =>
      c.clientWidth > 0 && c.width >= c.clientWidth - 1), { timeout: 20000 }).toBe(true);
    const readyMs = await page.evaluate(t => Math.round(performance.now() - t), start);
    const packed = await response.body();
    const timings = await page.evaluate(async ({ url, data }) => {
      const entry = performance.getEntriesByName(url)[0] as PerformanceResourceTiming;
      const blob = new Blob([Uint8Array.from(atob(data), c => c.charCodeAt(0))]);
      const samples: number[] = [];
      for (let i = 0; i < 5; i++) {
        const from = performance.now();
        const bytes = await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
        samples.push(performance.now() - from);
        if (new DataView(bytes).getUint32(0, true) !== 0x46546c67) throw Error('Invalid GLB');
      }
      return { fetchMs: Math.round(entry.duration), decodeMedianMs: samples.sort((a, b) => a - b)[2] };
    }, { url, data: packed.toString('base64') });
    console.log(file, { readyMs, ...timings });
    const before = await canvas.screenshot();
    await canvas.press('ArrowRight');
    await expect.poll(async () => !(await canvas.screenshot()).equals(before), { timeout: 15000 }).toBe(true);
  }
  expect(models).toContain(baseURL + 'models/studio.hdr');
  expect(models.some(url => url.endsWith('.glb'))).toBe(false);
  await canvas.dispatchEvent('webglcontextlost');
  await expect(button('Retry 3D')).toBeFocused();
  await expect(page.getByRole('alert')).toBeVisible();
  await button('Memory').press('Enter');
  await expect(page.getByRole('img')).toHaveAccessibleName(/Memory/);
  expect(failures).toEqual([]);
});
