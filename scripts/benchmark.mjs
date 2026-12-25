// Run on a production build. Use normal browser GPU selection unless explicitly
// benchmarking SwiftShader in a trusted local environment.
import { chromium } from '@playwright/test';
import { preview } from 'vite';

const server = await preview({ preview: { host: '127.0.0.1', port: 4193, strictPort: true } });
let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.LAPTOP_CHROMIUM,
    headless: !process.argv.includes('--headed'),
    args: process.argv.includes('--software') ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : [],
  });
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  await page.addInitScript(() => {
    window.clears = [];
    const proto = WebGL2RenderingContext.prototype;
    const clear = proto.clear;
    proto.clear = function (mask) {
      window.clears.push(performance.now());
      return clear.call(this, mask);
    };
  });
  await page.goto(server.resolvedUrls.local[0] + '#/viewer');
  const studio = page.waitForResponse('**/studio.hdr');
  await page.getByText('Open 3D').click();
  await (await studio).finished();
  await page.getByRole('status').waitFor({ state: 'hidden' });
  await page.getByText('Internal parts').click();
  await page.getByRole('status').waitFor({ state: 'hidden' });
  const canvas = page.locator('canvas');
  await canvas.waitFor();
  const result = await canvas.evaluate(async surface => {
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
    const gl = surface.getContext('webgl2');
    const debug = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    await wait(2000);
    const fullWidth = surface.width;
    window.clears = [];
    await wait(2000);
    const idle = window.clears.length;
    window.clears = [];
    const start = performance.now();
    while (performance.now() - start < 10000) {
      await new Promise(requestAnimationFrame);
      surface.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    }
    const elapsed = performance.now() - start;
    const times = window.clears.slice();
    if (times.length < 2) throw Error('Orbit produced too few frames');
    const deltas = times.slice(1).map((value, i) => value - times[i]).sort((a,b) => a-b);
    const movingWidth = surface.width;
    await wait(1000);
    return { renderer, idle, clears: times.length, meanFps: times.length * 1000 / elapsed,
      medianFps: 1000 / deltas[Math.floor(deltas.length/2)],
      fullWidth, movingWidth, restoredWidth: surface.width };
  });
  console.log({ chromium: browser.version(), ...result });
  if (result.idle || result.fullWidth !== result.restoredWidth) process.exitCode = 1;
} finally {
  await browser?.close();
  await server.close();
}
