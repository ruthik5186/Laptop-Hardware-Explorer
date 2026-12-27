import { test, expect } from '@playwright/test';

test.use({ hasTouch: true, launchOptions: {
  executablePath: process.env.LAPTOP_CHROMIUM, args: ['--enable-unsafe-swiftshader'],
} });

test('portrait textures return to baseline and idle draws stop after touch', async ({ page }, info) => {
  test.setTimeout(180000);
  await page.addInitScript(() => {
    const gl = WebGL2RenderingContext.prototype;
    const live = new Set<WebGLTexture>();
    // Logical bytes requested for immutable RGBA8 2D textures, including
    // mip levels. This excludes driver padding, framebuffers and other formats.
    const bytes = new Map<WebGLTexture, number>();
    const storage = gl.texStorage2D;
    gl.texStorage2D = function (target, levels, format, width, height) {
      storage.call(this, target, levels, format, width, height);
      if (target !== this.TEXTURE_2D || (format !== this.SRGB8_ALPHA8 && format !== this.RGBA8)) return;
      const texture = this.getParameter(this.TEXTURE_BINDING_2D);
      if (!texture) throw Error('Missing 2D texture binding');
      let size = 0;
      // WebGL converts Three.js fractional log2 levels to an integer.
      for (let level=0; level<Math.trunc(levels); level++) {
        size += 4 * Math.max(1, width >> level) * Math.max(1, height >> level);
      }
      bytes.set(texture, size);
    };
    const make = gl.createTexture, remove = gl.deleteTexture, clear = gl.clear;
    let draws = 0;
    gl.createTexture = function () {
      const texture = make.call(this);
      if (texture) live.add(texture);
      return texture;
    };
    gl.deleteTexture = function (texture) {
      if (texture) { live.delete(texture); bytes.delete(texture); }
      remove.call(this, texture);
    };
    gl.clear = function (mask) { draws++; clear.call(this, mask); };
    Object.assign(window, { readRender: () => ({ textures: live.size, draws, bytes: [...bytes.values()].reduce((n,b) => n+b, 0) }) });
  });
  const read = () => page.evaluate<{ textures: number; draws: number; bytes: number }>('window.readRender()');
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await page.goto('./#/viewer');
  await click('Internal parts');
  await click('Open 3D');
  const canvas = page.locator('canvas');
  await expect(canvas).toBeVisible({ timeout: 30000 });
  await expect(page.getByRole('status')).toHaveCount(0, { timeout: 30000 });
  await click('Top view');
  await click('Check idle resources');
  await expect(page.getByText(/Model · Idle check passed · 0 renders/)).toBeVisible({ timeout: 20000 });
  const base = await read();
  expect(base.textures).toBeGreaterThan(0);
  await page.getByText('Compare an interior photograph').click();
  const counts = [];
  const sizes: number[] = [];
  expect(base.bytes).toBeGreaterThan(0);
  for (let i=0; i<3; i++) {
    await page.getByLabel('Interior photograph').setInputFiles(process.env.LAPTOP_PHOTO || 'assets/blender/textures/mainboard.jpg');
    await expect.poll(async () => (await read()).textures, { timeout: 20000 }).toBe(base.textures + 1);
    const full = (await read()).bytes - base.bytes;
    expect(full).toBeGreaterThan(0);
    await click('Align E41-55 service photo');
    await expect.poll(async () => (await read()).textures, { timeout: 20000 }).toBe(base.textures + 9);
    const cropped = (await read()).bytes - base.bytes;
    expect(cropped).toBeGreaterThan(0);
    if (i === 0) sizes.push(full, cropped);
    else expect([full, cropped]).toEqual(sizes);
    counts.push((await read()).textures);
    if (i === 0) {
      await canvas.scrollIntoViewIfNeeded();
      const rect = (await canvas.boundingBox())!;
      const x = rect.x+rect.width/2, y = rect.y+rect.height/2;
      const cdp = await page.context().newCDPSession(page);
      for (const fingers of [1,2]) {
        const before = await canvas.screenshot();
        const start = await read();
        for (let step=0; step<=4; step++) {
          const distance = 24+step*9;
          await cdp.send('Input.dispatchTouchEvent', {
            type: step ? 'touchMove' : 'touchStart',
            touchPoints: fingers === 1 ? [{ x:x+step*12, y }] : [{ x:x-distance, y }, { x:x+distance, y }],
          });
        }
        await cdp.send('Input.dispatchTouchEvent', { type:'touchEnd', touchPoints:[] });
        await expect.poll(async () => (await read()).draws).toBeGreaterThan(start.draws);
        await expect.poll(() => canvas.evaluate((c: HTMLCanvasElement) => c.width >= c.clientWidth-1),
          { timeout: 15000 }).toBe(true);
        expect((await canvas.screenshot()).equals(before)).toBe(false);
      }
      await cdp.detach();
      await click('Check idle resources');
      await expect(page.getByText(/Nine textures · Idle check passed · 0 renders/)).toBeVisible({ timeout: 20000 });
      const settled = await read();
      await page.waitForTimeout(2000);
      expect(await read()).toEqual(settled);
    }
    await click('Remove photo');
    await expect.poll(async () => (await read()).textures, { timeout: 20000 }).toBe(base.textures);
    counts.push((await read()).textures);
    expect((await read()).bytes).toBe(base.bytes);
  }
  console.log(info.project.name, 'RGBA8 baseline bytes, full and crop increments', base.bytes, sizes);
  console.log(info.project.name, 'initial and alternating loaded/removed texture counts', [base.textures, ...counts]);
});
