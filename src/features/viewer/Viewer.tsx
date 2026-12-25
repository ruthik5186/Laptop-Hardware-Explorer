import { Component, lazy, Suspense, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { parts, type Part } from './parts';

const Scene = lazy(() => import('./Scene'));

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function Viewer() {
  const [selected, select] = useState<Part>('display');
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const [spread, setSpread] = useState(0);
  const [reset, setReset] = useState(0);
  const current = parts.find(part => part.id === selected)!;

  function fallback() {
    setActive(false);
    setFailed(true);
  }

  return (
    <section className="viewer">
      <p className="text-sm text-slate-300">Lenovo E41-55 · Illustrative exterior</p>
      <h1>Laptop viewer</h1>
      <div className="flex gap-2 mb-4">
        <button aria-pressed={!active} onClick={() => setActive(false)}>2D diagram</button>
        <button aria-pressed={active} onClick={() => { setFailed(false); setActive(true); }}>
          {failed ? 'Retry 3D' : 'Open 3D'}
        </button>
      </div>
      {failed && <p role="alert">3D unavailable. Continue with the diagram or retry.</p>}
      <div className="grid gap-5 md:grid-cols-[2fr_1fr]">
        <div className="min-w-0">
          <div className="stage">
            {active ? (
              <SceneBoundary onError={fallback}>
                <Suspense fallback={<p role="status">Loading viewer…</p>}>
                  <Scene selected={selected} select={select} spread={spread} reset={reset} fallback={fallback} />
                </Suspense>
              </SceneBoundary>
            ) : (
              <svg role="img" aria-label={current.label + ' highlighted on laptop'} viewBox="0 0 400 320">
                <g stroke="#a2b5c6" strokeWidth="2">
                  {parts.map(part => (
                    <path key={part.id} onClick={() => select(part.id)} cursor="pointer"
                      fill={part.id === selected ? '#52d8df' : '#344351'}
                      d={({ display:'M65 25H335V174H65Z', keyboard:'M77 192H323L336 238H64Z',
                        touchpad:'M159 250H241L245 281H155Z', case:'M65 180H335L375 295H25Z' })[part.id]} />
                  )).reverse()}
                </g>
              </svg>
            )}
          </div>
          {active && <>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <label className="grid grow">Explode · {spread}%
                <input type="range" min="0" max="100" value={spread} onChange={e => setSpread(+e.target.value)} />
              </label>
              <button onClick={() => { setSpread(0); setReset(r => r + 1); }}>Reset view</button>
            </div>
            <p className="text-sm text-slate-300">Drag to orbit. Scroll or pinch to zoom. With the view focused, use arrows and + or −.</p>
          </>}
        </div>
        <aside>
          <h2 className="font-semibold mb-3">Exterior assemblies</h2>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
            {parts.map(part => <button key={part.id} aria-pressed={selected === part.id}
              onClick={() => select(part.id)}>{part.label}</button>)}
          </div>
          <div aria-live="polite" className="my-4">
            <h2 className="text-xl">{current.label}</h2>
            <p className="my-2 text-slate-300">{current.detail}</p>
            <Link to={'/explore/' + current.id}>Explore {current.label.toLowerCase()}</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
