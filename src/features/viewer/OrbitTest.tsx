import { medianRates } from './orbitMetrics';
import { IdleCheck } from './IdleCheck';
import { useEffect, useRef, useState, type RefObject } from 'react';

// Read the renderer's counter without polling WebGL or forcing GPU synchronization.
export const frameCounters = new WeakMap<HTMLCanvasElement, () => number>();

export function OrbitTest({ stage, mode }: { stage: RefObject<HTMLDivElement | null>; mode: string }) {
  const output = useRef<HTMLParagraphElement>(null);
  const [running, setRunning] = useState(false);
  const [report, setReport] = useState('');
  useEffect(() => {
    if (!running) return;
    const canvas = stage.current?.querySelector('canvas');
    const frames = canvas && frameCounters.get(canvas);
    function finish(message: string) {
      setReport(message);
      setRunning(false);
    }
    if (!canvas || !frames) return finish('Wait for 3D to load and retry.');
    canvas.scrollIntoView({ block: 'center' });
    const viewport = window.innerWidth + ' × ' + window.innerHeight;
    const rates = Array<number>(6).fill(0);
    const start = performance.now() + 2000;
    const gaps: number[] = [];
    const frameTimes: number[] = [];
    let previous = 0;
    let lastCallback = 0;
    let callbackStalls = 0;
    let longestCallback = 0;
    const gl = canvas.getContext('webgl2');
    const debug = gl?.getExtension('WEBGL_debug_renderer_info');
    const renderer = debug ? gl!.getParameter(debug.UNMASKED_RENDERER_WEBGL) : 'Renderer unavailable';
    let last = frames();
    let request = 0;
    function interrupt() {
      finish('Test interrupted. Keep this tab visible and the view unchanged.');
    }
    const tick = () => {
      if (!canvas.isConnected || document.hidden) return interrupt();
      const elapsed = performance.now() - start;
      if (elapsed >= 0) {
        const now = Math.min(elapsed, 60000);
        const delay = now - lastCallback;
        if (delay > 100) callbackStalls++;
        longestCallback = Math.max(longestCallback, delay);
        lastCallback = now;
      }
      const index = Math.floor(elapsed / 10000);
      const current = frames();
      if (index >= rates.length) {
        output.current?.scrollIntoView({ block: 'nearest' });
        const pass = rates.every(count => count >= 300);
        // Include the tail of the measured minute even if rendering stalled.
        gaps.push(60000-previous);
        gaps.sort((a, b) => a - b);
        const timing = gaps.length > 2
          ? [`99% of frame gaps ≤ ${Math.ceil(gaps[Math.ceil(.99*gaps.length)-1]!)} ms`,
              `Longest gap ${Math.ceil(gaps.at(-1)!)} ms`,
              `${gaps.filter(gap => gap > 100).length} over 100 ms`]
          : ['Too few frames to measure gaps'];
        return finish([pass ? (gaps.at(-1)! <= 100 ? '30 FPS sustained' : '30 FPS with hitches') : 'Below 30 FPS', mode, viewport,
          rates.map(count => (count / 10).toFixed(1)).join(' / ') + ' FPS',
          'Median FPS per 10 s ' + medianRates(frameTimes, rates.length).join(' / '), ...timing,
          `${callbackStalls} browser callback gaps over 100 ms (longest ${Math.ceil(longestCallback)} ms)`,
          renderer].join(' · '));
      }
      // Count at most one new render per animation frame, including after stalls.
      if (index >= 0 && current > last) {
        rates[index] = rates[index]! + 1;
        frameTimes.push(elapsed);
        gaps.push(elapsed - previous);
        previous = elapsed;
      }
      last = current;
      canvas.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', interrupt);
    window.addEventListener('resize', interrupt);
    return () => {
      cancelAnimationFrame(request);
      document.removeEventListener('visibilitychange', interrupt);
      window.removeEventListener('resize', interrupt);
    };
  }, [running, stage, mode]);
  return <div className="my-3">
    <button onClick={() => { setReport(''); setRunning(!running); }}>
      {running ? 'Stop orbit test' : 'Test 30 FPS'}
    </button>
    <p ref={output} className="text-sm text-slate-300" aria-live="polite">{running
      ? 'Testing for 60 seconds after warm-up. Keep this tab visible.'
      : report || 'Measures rendered frames in six 10-second intervals on this device.'}</p>
    <IdleCheck stage={stage} mode={mode} busy={running} />
  </div>;
}
