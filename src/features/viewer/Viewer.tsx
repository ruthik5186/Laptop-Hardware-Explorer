import { Component, lazy, Suspense, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { assets, parts, studies, type Selection, type View } from './parts';

const icons = {
  cpu: 'M10 10H54V54H10Z M21 21H43V43H21Z M20 3V10M32 3V10M44 3V10M20 54V61M32 54V61M44 54V61',
  memory: 'M2 10H62V30H2Z M2 36H62V56H2Z M15 16V24M32 16V24M49 16V24M15 42V50M32 42V50M49 42V50',
  hdd: 'M10 3H54V62H10Z M32 10a15 15 0 1 0 .1 0 M32 25L45 52',
  fan: 'M32 4a28 28 0 1 0 .1 0 M32 24a8 8 0 1 0 .1 0 M32 24L19 8M40 32L56 19M32 40L45 56M24 32L8 45',
  heatsink: 'M3 52H61V59H3Z M7 52V9M17 52V9M27 52V9M37 52V9M47 52V9M57 52V9',
  heatpipe: 'M5 39H29V60H5Z M12 39V16Q12 6 22 6H59M22 39V22Q22 16 28 16H59',
};

const Scene = lazy(() => import('./Scene'));

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function Viewer() {
  const [view, setView] = useState<View>('overview');
  const internal = view === 'studies';
  const [selected, select] = useState<Selection>('display');
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const [isolate, setIsolate] = useState(false);
  const [spread, setSpread] = useState(0);
  const [reset, setReset] = useState(0);
  const current = assets[view].nodes.find(part => part.id === selected)!;

  function switchView(next: View) {
    if (next === view) return;
    setIsolate(false);
    setView(next);
    select(next === 'studies' ? 'cpu' : 'display');
    setSpread(0);
    setFailed(false);
  }

  function fallback() {
    setActive(false);
    setFailed(true);
  }

  return (
    <section className="viewer">
      <p className="text-sm text-slate-300">Lenovo E41-55 · Illustrative model</p>
      <h1>Laptop viewer</h1>
      <div className="flex flex-wrap gap-2 mb-4">
        <button aria-pressed={!internal} onClick={() => switchView('overview')}>Exterior</button>
        <button aria-pressed={internal} onClick={() => switchView('studies')}>Internal parts</button>
      </div>
      {internal && <p className="mb-3 text-slate-300">Illustrative components · grouped for study. Scale and installed positions are unverified.</p>}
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
                  <Scene isolate={isolate} view={view} selected={selected} select={select} spread={spread} reset={reset} fallback={fallback} />
                </Suspense>
              </SceneBoundary>
            ) : internal ? (
              <svg role="img" aria-label={current.label + ' highlighted in study'} viewBox="0 0 420 270">
                {studies.map((part, i) => (
                  <g key={part.id} transform={`translate(${12 + (i % 3) * 134} ${14 + Math.floor(i / 3) * 128})`}
                    cursor="pointer" onClick={() => select(part.id)}>
                    <rect width="126" height="112" rx="9" fill={selected === part.id ? '#18383f' : '#192229'}
                      stroke={selected === part.id ? '#62dce5' : '#526570'} strokeWidth="2" />
                    <path fill="none" stroke="#8ae4eb" strokeWidth="3" transform="translate(31 10)"
                      d={icons[part.id]} />
                    <text x="63" y="94" textAnchor="middle" fill="white" fontSize="17">{part.label}</text>
                  </g>
                ))}
              </svg>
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
              {internal && <button aria-pressed={isolate} onClick={() => {
                setIsolate(!isolate);
                setReset(r => r + 1);
              }}>{isolate ? 'Show all parts' : 'Isolate selection'}</button>}
              {!isolate && <label className="grid grow">{internal ? 'Lift selection' : 'Explode'} · {spread}%
                <input type="range" min="0" max="100" value={spread} onChange={e => setSpread(+e.target.value)} />
              </label>}
              <button onClick={() => { setIsolate(false); setSpread(0); setReset(r => r + 1); }}>Reset view</button>
            </div>
            <p className="text-sm text-slate-300">Drag to orbit. Scroll or pinch to zoom. With the view focused, use arrows and + or −.</p>
          </>}
        </div>
        <aside>
          <h2 className="font-semibold mb-3">{internal ? 'Internal assemblies' : 'Exterior assemblies'}</h2>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
            {assets[view].nodes.map(part => <button key={part.id} aria-pressed={selected === part.id}
              onClick={() => select(part.id)}>{part.label}</button>)}
          </div>
          <div aria-live="polite" className="my-4">
            <h2 className="text-xl">{current.label}</h2>
            <p className="my-2 text-slate-300">{current.detail}</p>
            <Link to={'/explore/' + current.id}>Explore {current.label.toLowerCase()}</Link>
          </div>
          {active && <details className="text-sm text-slate-300">
            <summary>Photo sources and licenses</summary>
            <p>Key legends from <a href="https://commons.wikimedia.org/wiki/File:LenovoKeyboard.jpg">Raysonho’s Lenovo keyboard</a> (CC0).</p>
            <p>DDR4 surface adapted from <a href="https://commons.wikimedia.org/wiki/File:DDR_4_RAM_SO-DIMM_16GB_by_Micron-top_back_PNr%C2%B00841.jpg">D-Kuru’s Micron photo</a>. The adapted texture and study model use <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
            <p>Lighting from <a href="https://polyhaven.com/a/studio_small_08">Studio Small 08 by Sergej Majboroda</a> (CC0).</p>
          </details>}
        </aside>
      </div>
    </section>
  );
}
