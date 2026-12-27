import { useEffect, useState, type RefObject } from 'react';

type Sample = { frame: number; geometries: number; textures: number; programs: number };
export const resourceCounters = new WeakMap<HTMLCanvasElement, () => Sample>();

export function IdleCheck({ stage, mode, busy }: {
  stage: RefObject<HTMLDivElement | null>; mode: string; busy: boolean;
}) {
  const [running, setRunning] = useState(false);
  const [report, setReport] = useState('');
  useEffect(() => {
    if (!running || busy) return;
    const canvas = stage.current?.querySelector('canvas');
    const sample = canvas && resourceCounters.get(canvas);
    function finish(text: string) {
      setRunning(false);
      setReport(text);
    }
    function interrupt() {
      finish('Check interrupted. Keep the viewer visible and still.');
    }
    if (!canvas || !sample || stage.current?.querySelector('[role=status]')) {
      return finish('Wait for the model to load, then retry.');
    }
    if (document.hidden) return interrupt();
    let end: number | undefined;
    const start = window.setTimeout(() => {
      const a = sample();
      end = window.setTimeout(() => {
        if (!canvas.isConnected || document.hidden) return interrupt();
        const b = sample();
        const draws = b.frame - a.frame;
        const stable = a.geometries === b.geometries && a.textures === b.textures && a.programs === b.programs;
        finish([mode, draws === 0 && stable ? 'Idle check passed' : 'Activity detected',
          draws + ' renders in 5 seconds', 'Geometries ' + a.geometries + ' → ' + b.geometries,
          'Textures ' + a.textures + ' → ' + b.textures, 'Programs ' + a.programs + ' → ' + b.programs,
          'Renderer counts only. Driver memory requires an OS check.'].join(' · '));
      }, 5000);
    }, 2000);
    document.addEventListener('visibilitychange', interrupt);
    window.addEventListener('resize', interrupt);
    return () => {
      clearTimeout(start);
      clearTimeout(end);
      document.removeEventListener('visibilitychange', interrupt);
      window.removeEventListener('resize', interrupt);
    };
  }, [running, stage, mode, busy]);
  useEffect(() => {
    if (busy) { setRunning(false); setReport(''); }
  }, [busy]);
  return <div className="mt-2">
    <button disabled={busy} onClick={() => { setReport(''); setRunning(!running); }}>
      {running ? 'Cancel idle check' : 'Check idle resources'}
    </button>
    <p className="text-sm text-slate-300" aria-live="polite">{running
      ? 'Keep this tab still for seven seconds, including two seconds to settle.' : report}</p>
  </div>;
}
