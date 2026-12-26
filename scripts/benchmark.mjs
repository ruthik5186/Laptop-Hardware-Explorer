// Run on a production build. Use normal browser GPU selection unless explicitly
// benchmarking SwiftShader in a trusted local environment.
import { chromium } from '@playwright/test';
import { preview } from 'vite';

const software = process.argv.includes('--software');
const cpuCompositor = process.argv.includes('--cpu-compositor');
if (cpuCompositor && !software) throw Error('Use --cpu-compositor only with --software');
const stationary = process.argv.includes('--stationary');
if (stationary && (process.argv.includes('--require-smooth') || process.argv.includes('--require-30'))) {
  throw Error('Stationary callback timing cannot verify orbit FPS');
}
const smooth = process.argv.includes('--require-smooth');
const seconds = smooth || process.argv.includes('--sustained') ? 60 : 10;
const photoPath = process.argv.find(arg => arg.startsWith('--photo='))?.slice('--photo='.length)
  || (process.argv.includes('--photo') ? 'assets/blender/textures/mainboard.jpg' : undefined);
const server = await preview({ preview: { host: '127.0.0.1', port: 4193, strictPort: true } });
let browser;
async function benchmark() {
  browser = await chromium.launch({
    executablePath: process.env.LAPTOP_CHROMIUM,
    headless: !process.argv.includes('--headed'),
    args: software ? [
      '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
      ...(cpuCompositor ? ['--disable-gpu-compositing'] : []),
    ] : [],
  });
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && /shader|WebGL/i.test(message.text())) errors.push(message.text());
  });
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
  if (photoPath) {
    await page.getByText('Compare an interior photograph').click();
    await page.getByLabel('Interior photograph').setInputFiles(photoPath);
    await page.getByText('Align E41-55 service photo').click();
    await canvas.scrollIntoViewIfNeeded();
  }
  if (stationary) {
    // Keep the actual viewer and compositor loaded. Never count callbacks as draws.
    const control = await canvas.evaluate(async (_, duration) => {
      await new Promise(resolve => setTimeout(resolve, 4000));
      window.clears.length = 0;
      const start = performance.now();
      let last = start, callbacks = 0, stalls = 0, longest = 0;
      while (last - start < duration) {
        await new Promise(requestAnimationFrame);
        const now = performance.now();
        longest = Math.max(longest, now - last);
        if (now - last > 100) stalls++;
        callbacks++;
        last = now;
      }
      return { elapsedMs: last-start, callbacks, callbackGapsOver100Ms: stalls,
        longestCallbackGapMs: longest, clears: window.clears.length };
    }, seconds * 1000);
    if (errors.length || await page.getByRole('alert').count()) throw Error(errors.join('\n') || 'Viewer failed');
    console.log({ stationary, chromium: browser.version(), ...control });
    if (control.clears) process.exitCode = 1;
    return;
  }
  const result = await canvas.evaluate(async (surface, duration) => {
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
    // Track the browser's opportunities to deliver input separately from
    // WebGL submissions. A late callback can span multiple display refreshes.
    let lastCallback = start, longestCallbackGapMs = 0, callbackGapsOver100Ms = 0;
    while (performance.now() - start < duration) {
      await new Promise(requestAnimationFrame);
      const now = performance.now();
      const interval = now - lastCallback;
      longestCallbackGapMs = Math.max(longestCallbackGapMs, interval);
      if (interval > 100) callbackGapsOver100Ms++;
      lastCallback = now;
      surface.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    }
    const elapsed = performance.now() - start;
    const times = window.clears.slice();
    if (times.length < 2) throw Error('Orbit produced too few frames');
    const gaps = times.slice(1).map((value, i) => value - times[i]);
    const deltas = gaps.slice().sort((a,b) => a-b);
    const percentile = p => deltas[Math.ceil(p * deltas.length) - 1];
    const windows = Array.from({ length: duration / 10000 }, (_, index) => {
      const from = start + index * 10000;
      return times.filter(t => t >= from && t < from + 10000).length / 10;
    });
    const movingWidth = surface.width;
    await wait(1000);
    const afterMotion = window.clears.length;
    await wait(2000);
    return { renderer, desynchronized: gl.getContextAttributes()?.desynchronized ?? false, idle, postOrbitIdle: window.clears.length - afterMotion,
      tenSecondFps: windows, slowestGapMs: deltas.at(-1), clears: times.length, meanFps: times.length * 1000 / elapsed,
      medianFps: 1000 / deltas[Math.floor(deltas.length/2)],
      longestCallbackGapMs, callbackGapsOver100Ms,
      firstFrameMs: times[0] - start,
      trailingGapMs: elapsed - (times.at(-1) - start),
      firstSecondMaxGapMs: Math.max(times[0] - start, ...gaps.filter((_, i) => times[i] - start < 1000)),
      laterGapsOver100Ms: gaps.filter((gap, i) => times[i] - start >= 1000 && gap > 100).length,
      worstGapStartMs: times[gaps.indexOf(deltas.at(-1))] - start,
      p95GapMs: percentile(.95), p99GapMs: percentile(.99),
      gapsOver100Ms: gaps.filter(gap => gap > 100).length,
      fullWidth, movingWidth, restoredWidth: surface.width };
  }, seconds * 1000);
  if (errors.length) throw Error(errors.join('\n'));
  if (await page.getByRole('alert').count()) throw Error('Viewer or photo load failed');
  const sustained30 = seconds === 60 && result.tenSecondFps.every(rate => rate >= 30);
  const noHitches = Math.max(result.firstFrameMs, result.slowestGapMs, result.trailingGapMs) <= 100;
  console.log({ sustained30, noHitches, cpuCompositor, photo: Boolean(photoPath), chromium: browser.version(), ...result });
  if ((smooth && (!sustained30 || !noHitches)) || (process.argv.includes('--require-30') && !sustained30) || result.idle || result.postOrbitIdle || result.tenSecondFps.includes(0) || result.fullWidth !== result.restoredWidth) process.exitCode = 1;
}

try {
  await benchmark();
} finally {
  await browser?.close();
  await server.close();
}
