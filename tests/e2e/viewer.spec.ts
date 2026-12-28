import { expect, test, type Page } from '@playwright/test';

test.use({ launchOptions: {
  executablePath: process.env.LAPTOP_CHROMIUM,
  args: ['--enable-unsafe-swiftshader'],
} });

// Shader preparation and JPEG decoding can exceed five seconds with concurrent
// SwiftShader workers. Require a live canvas after the loading message clears.
async function expectModelReady(page: Page) {
  await expect(page.locator('canvas')).toHaveAccessibleName(/Orbit laptop/, { timeout: 15000 });
  await expect(page.getByRole('status')).toHaveCount(0, { timeout: 15000 });
  await expect(page.locator('canvas')).toBeVisible();
}

test('overview loads on request and preserves selection across views', async ({ page }) => {
  const models: string[] = [];
  page.on('request', request => {
    if (request.url().includes('.glb')) models.push(request.url());
  });
  await page.goto('./#/viewer');
  await page.getByRole('button', { name: 'Keyboard' }).click();
  await expect(page.getByRole('img')).toHaveAccessibleName(/Keyboard/);
  expect(models).toHaveLength(0);
  await page.getByText('Open 3D').click();
  const canvas = page.locator('canvas');
  await expectModelReady(page);
  await expect.poll(async () => canvas.evaluate(c => c.clientWidth), { timeout: 15000 }).toBeGreaterThan(100);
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
  await page.route('**/overview.glb*', route => route.fulfill({ status: 404 }));
  await page.goto('./#/viewer');
  await page.getByText('Open 3D').click();
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('button', { name: 'Touchpad' }).click();
  await expect(page.getByRole('img')).toHaveAccessibleName(/Touchpad/);
});

test('internal studies load independently and selection survives fallback', async ({ page }) => {
  const models: string[] = [];
  page.on('request', request => {
    if (request.url().includes('.glb')) models.push(request.url());
  });
  await page.goto('./#/viewer');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Internal parts').click();
  await button('Fan').press('Enter');
  await expect(page.getByRole('img')).toHaveAccessibleName(/Fan/);
  expect(models).toHaveLength(0);
  await button('Open 3D').click();
  await expectModelReady(page);
  expect(models.map(url => new URL(url).pathname.split('/').pop())).toEqual(['studies.glb.gz.bin']);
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
  await expectModelReady(page);
  await button('Internal parts').click();
  await expectModelReady(page);
  await expect(button('Processor')).toHaveAttribute('aria-pressed', 'true');
});

test('model swaps recycle GPU resources and closing 3D loses the context', async ({ page }) => {
  test.setTimeout(120000);
  // Track actual WebGL handles and ignore the capability probe, which draws nothing.
  await page.addInitScript(`{
    const contexts = new Set();
    const prototype = WebGL2RenderingContext.prototype;
    const live = { Buffer: new Set(), Texture: new Set() };
    for (const kind of Object.keys(live)) {
      const create = prototype['create' + kind];
      const remove = prototype['delete' + kind];
      prototype['create' + kind] = function() {
        const resource = create.call(this);
        if (resource) {
          contexts.add(this);
          live[kind].add(resource);
        }
        return resource;
      };
      prototype['delete' + kind] = function(resource) {
        live[kind].delete(resource);
        return remove.call(this, resource);
      };
    }
    window.readGpu = () => ({
      buffers: live.Buffer.size, textures: live.Texture.size,
      contexts: contexts.size, lost: [...contexts].filter(gl => gl.isContextLost()).length
    });
  }`);
  const read = () => page.evaluate<{ buffers: number; textures: number; contexts: number; lost: number }>('window.readGpu()');
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  const ready = async () => {
    await expectModelReady(page);
    // Wait for the full-detail pass so each cycle counts the same mesh set.
    const canvas = page.locator('canvas');
    await expect.poll(() => canvas.evaluate(c =>
      Math.abs((c as HTMLCanvasElement).width - c.clientWidth) <= 1), { timeout: 15000 }).toBe(true);
    await canvas.screenshot();
  };
  await page.goto('./#/viewer');
  const lighting = page.waitForResponse('**/studio.hdr');
  await click('Open 3D');
  await (await lighting).finished();
  await ready();
  const baseline = new Map<string, Awaited<ReturnType<typeof read>>>();
  for (let cycle = 0; cycle < 4; cycle++) {
    for (const view of ['Internal parts', 'Exterior']) {
      await click(view);
      await ready();
      const counts = await read();
      expect(counts.contexts).toBe(1);
      expect(counts.buffers).toBeGreaterThan(0);
      expect(counts.textures).toBeGreaterThan(0);
      if (!cycle) baseline.set(view, counts);
      else expect(counts).toEqual(baseline.get(view));
    }
  }
  expect(baseline.get('Exterior')?.buffers).not.toEqual(baseline.get('Internal parts')?.buffers);
  await test.info().attach('WebGL counts', { body: JSON.stringify([...baseline]), contentType: 'application/json' });
  await click('2D diagram');
  await expect.poll(async () => (await read()).lost).toBe(1);
  await click('Open 3D');
  await ready();
  await expect.poll(async () => (await read()).contexts).toBe(2);
  await click('2D diagram');
  await expect.poll(async () => (await read()).lost).toBe(2);
});

test('missing WebGL keeps the diagram usable without fetching assets', async ({ page }) => {
  await page.addInitScript('HTMLCanvasElement.prototype.getContext = () => null');
  const requests: string[] = [];
  page.on('request', request => {
    if (request.url().includes('/models/')) requests.push(request.url());
  });
  await page.goto('./#/viewer');
  await page.getByText('Open 3D').click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByRole('img')).toHaveAccessibleName(/Display/);
  expect(requests).toEqual([]);
});

test('service view supports local photo projection and two-sided inspection', async ({ page }) => {
  test.setTimeout(60000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && /shader|WebGL/i.test(message.text())) errors.push(message.text());
  });
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await page.goto('./#/viewer');
  await click('Internal parts');
  for (const name of ['System board', 'Main battery', 'Wi-Fi card', 'RTC battery']) {
    await click(name);
    await expect(page.getByRole('img')).toHaveAccessibleName(new RegExp(name));
  }
  await click('Open 3D');
  await expectModelReady(page);
  await click('Top view');
  await page.getByText('Compare an interior photograph').click();
  const input = page.getByLabel('Interior photograph');
  await input.setInputFiles({ name: 'broken.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('bad') });
  await expect(page.getByRole('alert')).toContainText('readable JPEG');
  const outbound: string[] = [];
  page.on('request', req => { if (/^https?:/.test(req.url())) outbound.push(req.url()); });
  await input.setInputFiles('assets/blender/textures/keycaps.jpg');
  const slider = page.getByRole('slider', { name: /Photo strength/ });
  await slider.press('End');
  await expect(slider).toHaveValue('100');
  const canvas = page.locator('canvas');
  await expect.poll(() => canvas.evaluate(c => (c as HTMLCanvasElement).width === Math.round(c.clientWidth))).toBe(true);
  const projected = await canvas.screenshot();
  const zoom = page.getByRole('slider', { name: /Photo zoom/ });
  await zoom.press('End');
  await expect(zoom).toHaveValue('170');
  await expect.poll(async () => projected.equals(await canvas.screenshot())).toBe(false);
  await click('Center photo');
  await expect(zoom).toHaveValue('100');
  await slider.press('Home');
  await expect.poll(async () => projected.equals(await canvas.screenshot())).toBe(false);
  await click('Remove photo');
  await expect(slider).toHaveCount(0);
  await click('Processor');
  await click('Isolate selection');
  await click('Underside');
  await canvas.press('ArrowRight');
  await click('System board');
  await expect(page.getByRole('link', { name: 'Explore system board' })).toBeVisible();
  for (const name of ['Power stages', 'Ribbon connector', 'Edge ports', 'RAM sockets', 'Drive connector']) {
    const preset = page.getByRole('button', { name, exact: true });
    await preset.press('Enter');
    await expect(preset).toHaveAttribute('aria-pressed', 'true');
  }
  await click('Fan');
  await expect(page.getByRole('button', { name: 'Edge ports' })).toHaveCount(0);
  await click('Reset view');
  await expect(page.getByRole('button', { name: 'Isolate selection' })).toBeVisible();
  expect(errors).toEqual([]);
  expect(outbound).toEqual([]);
});

test('photo corners follow the isolated battery and drive cover', async ({ page }) => {
  test.setTimeout(60000);
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await page.goto('./#/viewer');
  await click('Internal parts');
  await click('Main battery');
  await click('Open 3D');
  await expectModelReady(page);
  await page.getByText('Compare an interior photograph').click();
  await page.getByLabel('Interior photograph').setInputFiles('assets/blender/textures/battery.jpg');
  const marker = page.getByRole('button', { name: 'Mark photo corner' });
  await click('Align E41-55 service photo');
  await expect(page.getByRole('slider', { name: /Photo strength/ })).toHaveValue('100');
  await expect(page.getByText('Four corners aligned')).toBeVisible();
  await click('Center photo');
  await marker.scrollIntoViewIfNeeded();
  const rect = (await marker.boundingBox())!;
  for (const [x,y] of [[.14,.09],[.86,.04],[.97,.94],[.02,.86]] as const) {
    await marker.click({ position: { x: rect.width*x, y: rect.height*y } });
  }
  await expect(page.getByText('Four corners aligned')).toBeVisible();
  await click('Undo corner');
  await expect(page.getByText('Mark the hinge left corner')).toBeVisible();
  for (let i = 0; i < 8; i++) await marker.press('Shift+ArrowRight');
  await marker.press('Enter');
  await expect(page.getByText('Invalid outline.', { exact: false })).toBeVisible();
  await click('Undo corner');
  await marker.click({ position: { x: rect.width*.02, y: rect.height*.86 } });
  await expect(page.getByText('Four corners aligned')).toBeVisible();
  await click('Isolate selection');
  const strength = page.getByRole('slider', { name: /Photo strength/ });
  await expect(strength).toBeVisible();
  await click('Hard drive');
  await expect(strength).toBeVisible();
  await click('Show drive cutaway');
  await expect(strength).toHaveCount(0);
  await click('Fan');
  await expect(strength).toBeVisible();
  await page.locator('canvas').press('ArrowRight');
  await click('Wi-Fi card');
  await expect(strength).toBeVisible();
  await click('Memory');
  await expect(strength).toHaveCount(0);
  await click('Hard drive');
  await click('Show drive cover');
  await expect(strength).toBeVisible();
  await click('Reset view');
  await expect(strength).toHaveCount(0);
});

test('portrait preset extracts nine local surfaces and runs a cancellable orbit', async ({ page }) => {
  test.setTimeout(60000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && /shader|WebGL/i.test(message.text())) errors.push(message.text());
  });
  await page.addInitScript(() => {
    const gl = WebGL2RenderingContext.prototype;
    const live = new Set<WebGLSync>();
    const createFence = gl.fenceSync, deleteFence = gl.deleteSync;
    let peak = 0;
    gl.fenceSync = function (...args) {
      const fence = createFence.apply(this, args);
      if (fence) live.add(fence);
      peak = Math.max(peak, live.size);
      return fence;
    };
    gl.deleteSync = function (fence) {
      if (fence) live.delete(fence);
      deleteFence.call(this, fence);
    };
    Object.assign(window, { readQueue: () => ({ peak, pending: live.size }) });
    const draw = gl.drawElements;
    gl.drawElements = function (...args) {
      if (!document.body.dataset.prepared && this.isEnabled(this.SCISSOR_TEST) &&
          this.getParameter(this.SCISSOR_BOX)[2] <= 2) {
        document.body.dataset.prepared = 'true';
      }
      return draw.apply(this, args);
    };
    const prototype = CanvasRenderingContext2D.prototype;
    prototype.drawImage = new Proxy(prototype.drawImage, {
      apply(draw, context, args) {
        const result = Reflect.apply(draw, context, args);
        if (args.length === 9 && args[0] instanceof HTMLImageElement && args[0].src.startsWith('blob:')) {
          const data = document.body.dataset;
          data.localCrops = String(Number(data.localCrops ?? 0) + 1);
        }
        return result;
      },
    });
  });
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await page.goto('./#/viewer');
  await click('Internal parts');
  await click('Open 3D');
  await expectModelReady(page);
  await page.getByText('Compare an interior photograph').click();
  await page.getByLabel('Interior photograph').setInputFiles('assets/blender/textures/mainboard.jpg');
  await click('Align E41-55 service photo');
  await expect(page.locator('body')).toHaveAttribute('data-local-crops', '9');
  const canvas = page.locator('canvas');
  await expect(page.locator('body')).toHaveAttribute('data-prepared', 'true');
  // Alignment moves the camera. Capture the full-resolution baseline only
  // after the temporary motion buffer has been restored.
  await expect.poll(() => canvas.evaluate((c: HTMLCanvasElement) =>
    c.clientWidth > 0 && c.width >= c.clientWidth - 1), { timeout: 15000 }).toBe(true);
  const width = await canvas.evaluate(el => (el as HTMLCanvasElement).width);
  const scissored = () => canvas.evaluate(el => {
    const gl = (el as HTMLCanvasElement).getContext('webgl2')!;
    return gl.isEnabled(gl.SCISSOR_TEST);
  });
  expect(await scissored()).toBe(false);
  await click('Test 30 FPS');
  await expect.poll(() => canvas.evaluate(el => (el as HTMLCanvasElement).width), { timeout: 15000 }).toBeLessThan(width);
  expect(await scissored()).toBe(false);
  await expect.poll(() => page.evaluate('window.readQueue().peak')).toBe(2);
  await click('Stop orbit test');
  await expect.poll(() => canvas.evaluate(el => (el as HTMLCanvasElement).width), { timeout: 15000 }).toEqual(width);
  await expect.poll(() => page.evaluate('window.readQueue()')).toEqual({ peak: 2, pending: 0 });
  await click('Memory');
  await click('Isolate selection');
  await expect(page.getByRole('slider', { name: /Photo strength/ })).toBeVisible();
  await click('System board');
  await click('Drive connector');
  await expect(page.getByRole('slider', { name: /Photo strength/ })).toBeVisible();
  await click('Remove photo');
  expect(errors).toEqual([]);
});

test('system board clicks ignore the hidden main battery', async ({ page }) => {
  test.setTimeout(90000);
  await page.goto('./#/viewer');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Internal parts').click();
  await page.locator('svg').getByText('Main battery').click();
  const laminate = page.locator('.stage svg path');
  const shape = (await laminate.boundingBox())!;
  // Exposed laminate between the Wi-Fi card and the memory slots.
  await laminate.click({ position: { x: shape.width*.37, y: shape.height*.82 } });
  await expect(button('System board')).toHaveAttribute('aria-pressed', 'true');
  await button('Open 3D').click();
  await expect(page.locator('canvas')).toHaveAccessibleName(/Orbit laptop/, { timeout: 30000 });
  await expect(page.getByRole('status')).toHaveCount(0, { timeout: 30000 });
  await button('Top view').click();
  const canvas = page.locator('canvas');
  async function pick(xMm: number, zMm: number) {
    await expect.poll(() => canvas.evaluate((c: HTMLCanvasElement) => c.width >= c.clientWidth - 1), { timeout: 15000 }).toBe(true);
    const box = (await canvas.boundingBox())!;
    // Camera framing uses the shorter edge. A percentage of width can
    // land on the battery lip at narrow widths. Aim in chassis millimetres.
    const scale = Math.min(box.width, box.height) / (2 * 490 * Math.tan(22 * Math.PI / 180));
    await canvas.click({ position: { x: box.width/2 + xMm*scale, y: box.height/2 + zMm*scale } });
  }
  await pick(-50, -30);
  await expect(button('Main battery')).toHaveAttribute('aria-pressed', 'true');
  await pick(25, 60); // Exposed controller between the radio and memory.
  await expect(button('System board')).toHaveAttribute('aria-pressed', 'true');
  await button('Isolate selection').click();
  await button('Top view').click();
  await pick(-50, -30);
  await expect(button('System board')).toHaveAttribute('aria-pressed', 'true');
  await expect(button('Power stages')).toBeVisible();
  await page.getByRole('link', { name: 'Explore system board' }).click();
  await expect(page.getByRole('heading', { name: 'Motherboard', level: 1, exact: true })).toBeVisible();
});

declare const axe: typeof import('axe-core');

test('isolated parts support keyboard pan and focus recovery after context loss', async ({ page }) => {
  test.setTimeout(90000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./#/viewer');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Internal parts').press('Enter');
  await button('Open 3D').press('Enter');
  await expectModelReady(page);
  await button('Isolate selection').press('Enter');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAccessibleName(/Pan with Shift/);
  await canvas.focus();
  const settle = async () => {
    await expect.poll(() => canvas.evaluate((c: HTMLCanvasElement) => c.width >= c.clientWidth - 1),
      { timeout: 15000 }).toBe(true);
  };
  await settle();
  const before = await canvas.screenshot();
  await canvas.press('Shift+ArrowRight');
  await settle();
  expect((await canvas.screenshot()).equals(before)).toBe(false);
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
  const scan = () => page.evaluate(async () => (await axe.run()).violations.map(v => [v.id, v.nodes.map(n => n.target)]));
  expect.soft(await scan()).toEqual([]);
  await canvas.dispatchEvent('webglcontextlost');
  await expect(button('Retry 3D')).toBeFocused();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByRole('img')).toHaveAccessibleName(/Processor/);
  expect(await scan()).toEqual([]);
});

test('missing compressed overview falls back to the original GLB', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', request => {
    if (request.url().includes('overview.glb')) requests.push(new URL(request.url()).pathname.split('/').pop()!);
  });
  await page.route('**/overview.glb.gz.bin', route => route.fulfill({ status: 404 }));
  await page.goto('./#/viewer');
  await page.getByRole('button', { name: 'Open 3D' }).press('Enter');
  await expectModelReady(page);
  expect(requests).toEqual(['overview.glb.gz.bin', 'overview.glb']);
});

test('orbit and idle measurements stop on visibility changes', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('./#/viewer');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Internal parts').press('Enter');
  await button('Open 3D').press('Enter');
  await expectModelReady(page);
  const hide = () => page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
    Reflect.deleteProperty(document, 'hidden');
  });
  await button('Test 30 FPS').press('Enter');
  await expect(button('Stop orbit test')).toBeVisible();
  await hide();
  await expect(page.getByText(/Test interrupted/)).toBeVisible();
  await button('Check idle resources').press('Enter');
  await expect(button('Cancel idle check')).toBeVisible();
  await hide();
  await expect(page.getByText(/Check interrupted/)).toBeVisible();
});
