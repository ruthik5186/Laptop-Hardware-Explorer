import { useEffect, useState } from 'react';
import { type Point, projection, identity, serviceCorners } from './projection';

const labels = ['front left', 'front right', 'hinge right', 'hinge left'];

export function PhotoCorners({ file, points, change }: {
  file: File;
  points: Point[];
  change: (points: Point[], transform: number[]) => void;
}) {
  const [url, setUrl] = useState('');
  const [cursor, setCursor] = useState<Point>([.5, .5]);
  useEffect(() => {
    const src = URL.createObjectURL(file);
    setUrl(src);
    return () => URL.revokeObjectURL(src);
  }, [file]);
  function mark(point: Point) {
    if (points.length === 4) return;
    const next = [...points, point];
    change(next, projection(next) ?? identity);
  }
  const prompt = points.length < 4 ? 'Mark the ' + labels[points.length] + ' corner'
    : projection(points) ? 'Four corners aligned' : 'Invalid outline. Undo a corner or start over.';
  return <div className="my-3">
    <button onClick={() => change(serviceCorners, projection(serviceCorners)!)}>Align E41-55 service photo</button>
    <p className="text-sm text-slate-300">For the original portrait crop with ports along the top. The preset rotates and aligns that view automatically.</p>
    <p aria-live="polite">{prompt}</p>
    <p className="text-sm text-slate-300">For other photos with the ports on the right, pick the chassis corners clockwise, starting at the upper left. Use the arrow keys and Enter for keyboard alignment.</p>
    {url && <button type="button" className="relative block w-full !p-0 overflow-hidden cursor-crosshair"
      aria-label="Mark photo corner" onKeyDown={e => {
        const step = e.shiftKey ? .05 : .005;
        const dx = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft');
        const dy = Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp');
        if (!dx && !dy) return;
        e.preventDefault();
        const clamp = (x: number) => Math.min(1, Math.max(0, x));
        setCursor(([x,y]) => [clamp(x + dx*step), clamp(y + dy*step)]);
      }} onClick={event => {
        if (event.detail === 0) return mark(cursor);
        const rect = event.currentTarget.getBoundingClientRect();
        mark([(event.clientX-rect.left)/rect.width, (event.clientY-rect.top)/rect.height]);
      }}>
      <img className="block w-full" src={url} alt="" draggable={false} />
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <polyline points={(points.length === 4 ? [...points, points[0]!] : points).map(([x,y]) => [100*x,100*y].join(',')).join(' ')}
          stroke="#62dce5" strokeWidth=".6" fill="none" />
      </svg>
      {[...points, ...(points.length < 4 ? [cursor] : [])].map(([x,y],i) =>
        <span key={i} className="absolute rounded-full border-2 border-black size-4 -translate-x-1/2 -translate-y-1/2"
          style={{left: x*100+'%', top: y*100+'%', background: i===points.length ? '#ffc354' : '#62dce5'}} />)}
    </button>}
    {points.length > 0 && <button onClick={() => change(points.slice(0,-1), identity)}>Undo corner</button>}
  </div>;
}
