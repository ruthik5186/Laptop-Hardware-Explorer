import { expect, test } from '@playwright/test';
import { gzipSync, gunzipSync } from 'node:zlib';
declare const axe: typeof import('axe-core');

const routes = [
  ['explore/memory?mode=engineering', 'System memory'],
  ['viewer', 'Laptop viewer'],
  ['lab', 'Lessons'],
  ['lab/startup?mode=engineering', 'From power button to Windows'],
  ['simulate', 'Simulations'],
  ['simulate/power', 'Power flow'],
  ['simulate/data?mode=engineering', 'Data flow'],
  ['simulate/startup', 'Power-on to Windows startup'],
  ['simulate/thermal?mode=engineering', 'CPU heat and cooling'],
  ['simulate/diagnose-charging', 'Plugged in but not charging'],
] as const;

test('cold 2D entry stays within the script budget and defers models', async ({ page, baseURL }) => {
  const scripts = new Set<string>();
  const models: string[] = [];
  page.on('request', request => {
    if (request.resourceType() === 'script') scripts.add(request.url());
    if (/\.(glb(?:\.gz\.bin)?|hdr)(\?|$)/i.test(request.url())) models.push(request.url());
  });
  await page.goto('./#/explore/memory');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('System memory');
  await page.getByRole('link', { name: 'Laptop viewer' }).press('Enter');
  await expect(page.getByRole('button', { name: 'Open 3D' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Exterior assemblies' })).toBeVisible();
  expect(models).toEqual([]);
  expect(scripts.size).toBeGreaterThan(0);
  let total = 0;
  for (const url of scripts) {
    expect(url.startsWith(baseURL! + 'assets/')).toBe(true);
    const response = await page.request.get(url);
    expect(response.ok()).toBe(true);
    total += gzipSync(await response.body()).length;
  }
  console.log('2D JavaScript gzip bytes', total);
  expect(total).toBeLessThanOrEqual(250 * 1024);
});

test('project model URLs serve valid assets within overview budgets', async ({ page, request }) => {
  for (const name of ['overview.glb', 'studies.glb', 'studio.hdr']) {
    const response = await request.get('./models/' + name);
    expect(response.status()).toBe(200);
    const bytes = await response.body();
    if (name === 'studio.hdr') {
      expect(bytes.subarray(0, 80).toString()).toMatch(/^#\?RADIANCE[\s\S]*-Y 512 \+X 1024/);
      continue;
    }
    const packed = await request.get('./models/' + name + '.gz.bin');
    expect(packed.status()).toBe(200);
    const payload = await packed.body();
    expect(payload.length).toBeLessThan(bytes.length);
    expect(gunzipSync(payload).equals(bytes)).toBe(true);
    expect(bytes.subarray(0, 4).toString()).toBe('glTF');
    expect(bytes.readUInt32LE(8)).toBe(bytes.length);
    if (name !== 'overview.glb') continue;
    expect(bytes.length).toBeLessThanOrEqual(3 * 1024 * 1024);
    const end = 20 + bytes.readUInt32LE(12);
    const gltf = JSON.parse(bytes.subarray(20, end).toString());
    let triangles = 0;
    for (const node of gltf.nodes) {
      if (node.mesh === undefined) continue;
      for (const primitive of gltf.meshes[node.mesh].primitives) {
        expect(primitive.mode ?? 4).toBe(4);
        triangles += gltf.accessors[primitive.indices ?? primitive.attributes.POSITION].count / 3;
      }
    }
    console.log('Overview bytes and triangles', bytes.length, triangles);
    expect(triangles).toBeGreaterThan(0);
    expect(triangles).toBeLessThanOrEqual(100000);
    for (const image of gltf.images) {
      const view = gltf.bufferViews[image.bufferView];
      const start = end + 8 + (view.byteOffset ?? 0);
      const encoded = bytes.subarray(start, start + view.byteLength).toString('base64');
      const size = await page.evaluate(async data => {
        const bitmap = await createImageBitmap(new Blob([Uint8Array.from(atob(data), c => c.charCodeAt(0))]));
        const result = [bitmap.width, bitmap.height];
        bitmap.close();
        return result;
      }, encoded);
      console.log('Overview texture dimensions', size);
      expect(Math.max(...size)).toBeLessThanOrEqual(2048);
    }
  }
});

test('direct routes reload without WebGL and pass automated accessibility checks', async ({ page, baseURL }) => {
  test.setTimeout(120000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = new Proxy(original, {
      apply(target, canvas, args) {
        return String(args[0]).includes('webgl') ? null : Reflect.apply(target, canvas, args);
      },
    });
  });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.url());
  });
  for (const [route, title] of routes) {
    const url = baseURL + '#/' + route;
    await page.goto(url);
    await page.reload();
    await expect(page).toHaveURL(url);
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText(title);
    if (route.includes('mode=engineering')) {
      await expect(page.getByRole('link', { name: 'Engineering', exact: true })).toHaveAttribute('aria-current', 'true');
    }
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route).toBe(true);
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const issues = await page.evaluate(async () => {
      const result = await axe.run();
      return result.violations.map(v => [v.id, v.nodes.map(n => n.target)]);
    });
    expect.soft(issues, route).toEqual([]);
  }
  expect(errors).toEqual([]);
});

test('keyboard-only diagnostic result remains accessible in forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await page.goto('./#/simulate/diagnose-charging');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  for (const name of ['Review observations', '97% after a full charge', 'Reveal answer']) {
    const button = page.getByRole('button', { name, exact: true });
    for (let i = 0; i < 20 && !await button.evaluate(el => el === document.activeElement); i++) {
      await page.keyboard.press('Tab');
    }
    await expect(button).toBeFocused();
    await page.keyboard.press('Enter');
  }
  await expect(page.locator('#lab-answer')).toBeVisible();
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
  expect(await page.evaluate(async () => (await axe.run()).violations.map(v => v.id))).toEqual([]);
});
