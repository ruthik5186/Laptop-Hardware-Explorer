import { Component, lazy, Suspense, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { closeups, centered, type Angle, layout, assets, parts, studies, type Selection, type View } from './parts';

import { OrbitTest } from './OrbitTest';
import { PhotoCorners } from './PhotoCorners';
import { projection, serviceCorners, type Point } from './projection';

const Scene = lazy(() => import('./Scene'));

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function Viewer() {
  const portrait = import.meta.env.VITE_OFFLINE === 'true'
    ? (window as Window & { offlinePortrait?: File }).offlinePortrait
    : undefined;
  const stage = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>(portrait ? 'studies' : 'overview');
  const [angle, setAngle] = useState<Angle>(portrait ? 'top' : 'orbit');
  const [alignment, setAlignment] = useState(() => portrait ? { ...centered, transform: projection(serviceCorners)! } : centered);
  const [corners, setCorners] = useState<Point[]>(portrait ? serviceCorners : []);
  const [cutaway, setCutaway] = useState(false);
  const [photo, setPhoto] = useState<File | undefined>(portrait);
  const [photoError, setPhotoError] = useState(false);
  const [opacity, setOpacity] = useState(portrait ? 100 : 55);
  const internal = view === 'studies';
  const [selected, select] = useState<Selection>(portrait ? 'fan' : 'display');
  const [active, setActive] = useState(Boolean(portrait));
  const [failed, setFailed] = useState(false);
  const [isolate, setIsolate] = useState(false);
  const [spread, setSpread] = useState(0);
  const [reset, setReset] = useState(0);
  const photoVisible = internal && (!isolate || (corners === serviceCorners && (selected === 'board' || selected === 'memory')) || ((selected !== 'hdd' || !cutaway) && ['battery', 'hdd', 'fan', 'heatsink', 'heatpipe', 'wifi', 'rtc'].includes(selected)));
  const current = assets[view].nodes.find(part => part.id === selected)!;

  function switchView(next: View) {
    if (next === view) return;
    setIsolate(false);
    setAngle('orbit');
    setPhoto(undefined);
    setCutaway(false);
    setView(next);
    select(next === 'studies' ? 'cpu' : 'display');
    setSpread(0);
    setFailed(false);
  }

  const retry = useRef<HTMLButtonElement>(null);
  const viewerControls = useRef<HTMLDivElement>(null);
  function fallback() {
    // Move focus only if the failing view is about to remove the focused control.
    if (viewerControls.current?.contains(document.activeElement)) retry.current?.focus();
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
      {internal && <p className="mb-3 text-slate-300">Underside · Front edge at top in plan view. Layout fitted to the E41-55 service photo and <a href="https://download.lenovo.com/consumer/mobiles_pub/e41_55_hmm.pdf#page=40">Lenovo’s service manual</a>. Memory is exposed. Isolate the hard drive to see beneath the black bay sheet. Labels are reconstructed.</p>}
      <div className="flex gap-2 mb-4">
        <button aria-pressed={!active} onClick={() => setActive(false)}>2D diagram</button>
        <button ref={retry} aria-pressed={active} onClick={() => { setFailed(false); setActive(true); }}>
          {failed ? 'Retry 3D' : 'Open 3D'}
        </button>
      </div>
      {failed && <p role="alert">3D unavailable. Continue with the diagram or retry.</p>}
      <div className="grid gap-5 md:grid-cols-[2fr_1fr]">
        <div ref={viewerControls} className="min-w-0">
          <div ref={stage} className="stage">
            {active ? (
              <SceneBoundary onError={fallback}>
                <Suspense fallback={<p role="status">Loading viewer…</p>}>
                  <Scene extract={corners === serviceCorners} cutaway={cutaway} photoFailed={() => { setPhoto(undefined); setPhotoError(true); }} angle={angle} alignment={alignment} photo={photoVisible ? photo : undefined} opacity={opacity} isolate={isolate} view={view} selected={selected} select={select} spread={spread} reset={reset} fallback={fallback} />
                </Suspense>
              </SceneBoundary>
            ) : internal ? (
              <svg role="img" aria-label={current.label + ' highlighted in study'} viewBox="-5 -5 340 240">
                <rect width="330" height="230" rx="8" fill="#131619" stroke="#526570" />
                {/* Stepped laminate underneath the removable assemblies. */}
                <path d="M175 20H321V220H110V144H175Z" cursor="pointer"
                  onClick={() => select('board')} fill={selected === 'board' ? '#19616b' : '#144364'}
                  stroke={selected === 'board' ? '#62dce5' : '#526570'} />
                {studies.map(part => {
                  const [x, y, w, h] = layout[part.id];
                  return <g key={part.id} transform={`translate(${x} ${y})`}
                    cursor="pointer" onClick={() => select(part.id)}>
                    <rect width={w} height={h} rx="4" fill={selected === part.id ? '#19616b' : '#273740'}
                      stroke={selected === part.id ? '#62dce5' : '#526570'} />
                    <text transform={`translate(${w/2} ${h/2}) rotate(${h > w*2 ? -90 : 0})`}
                      textAnchor="middle" dominantBaseline="central" fill="white" fontSize="10">
                      {({ cpu:'CPU', wifi:'Wi-Fi', rtc:'RTC' } as Record<string, string>)[part.id] ?? part.label}
                    </text>
                  </g>;
                })}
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
                setAngle('orbit');
                setReset(r => r + 1);
              }}>{isolate ? 'Show all parts' : 'Isolate selection'}</button>}
              {internal && <button onClick={() => { setAngle('top'); setReset(r => r+1); }}>Top view</button>}
              {isolate && <button onClick={() => { setAngle('bottom'); setReset(r => r+1); }}>Underside</button>}
              {selected === 'hdd' && <button aria-pressed={cutaway} onClick={() => {
                setCutaway(!cutaway);
                setAngle('top');
                setReset(r => r + 1);
              }}>{cutaway ? 'Show drive cover' : 'Show drive cutaway'}</button>}
              {!isolate && <label className="grid grow">{internal ? 'Lift selection' : 'Explode'} · {spread}%
                <input type="range" min="0" max="100" value={spread} onChange={e => setSpread(+e.target.value)} />
              </label>}
              <button onClick={() => { setIsolate(false); setAngle('orbit'); setPhoto(undefined); setCutaway(false); setSpread(0); setReset(r => r + 1); }}>Reset view</button>
            </div>
            {isolate && photoVisible && photo && <div className="mt-2">
              <label className="grid">Photo strength · {opacity}%
                <input type="range" value={opacity} onChange={e => setOpacity(+e.target.value)} />
              </label>
              <button onClick={() => setPhoto(undefined)}>Remove photo</button>
            </div>}
            {isolate && selected === 'board' && <div className="mt-3">
              <div className="flex flex-wrap gap-2">
                {(Object.keys(closeups) as Array<keyof typeof closeups>).map(key =>
                  <button key={key} aria-pressed={angle === key} onClick={() => {
                    setAngle(key);
                    setReset(r => r + 1);
                  }}>{closeups[key].label}</button>)}
              </div>
              <p aria-live="polite" className="my-2">{angle === 'sockets' || angle === 'bay' || angle === 'power' || angle === 'ribbon' || angle === 'ports'
                ? closeups[angle].detail : 'Choose a board detail to magnify it.'}</p>
            </div>}
            {internal && !isolate && <OrbitTest stage={stage}
              key={JSON.stringify([reset, spread, selected, cutaway, alignment, opacity, photo?.lastModified])}
              mode={!photo ? 'Model' : corners === serviceCorners ? 'Nine textures' : 'Projection'} />}
            {internal && !isolate && <details>
              <summary>Compare an interior photograph</summary>
              <p>Choose the original portrait service photo or an overhead photo with ports on the right. The viewer projects it onto upward-facing surfaces using a 330 × 230 mm outline. Alignment is approximate. The image stays in this tab. The portrait preset extracts nine textures locally and sets their strength to 100%. Lighting and reflections remain active. Inspect the fan, cooling fins, heatpipe, Wi-Fi card, RTC cell, battery and covered drive individually. The board crop covers the area beside the ribbon socket. The upper edge of the loose module supplies both RAM strips. The labels, processor and drive internals stay reconstructed.</p>
              <input className="max-w-full" type="file" accept="image/jpeg,image/png" aria-label="Interior photograph"
                onChange={event => {
                  const file = event.target.files?.[0];
                  event.target.value = '';
                  if (!file) return;
                  setPhotoError(false);
                  setOpacity(55);
                  setAlignment(centered);
                  setCorners([]);
                  setCutaway(false);
                  setPhoto(file);
                  setAngle('top');
                  setSpread(0);
                  setReset(r => r+1);
                }} />
              {photoError && <p role="alert">Choose a readable JPEG or PNG up to 8192 pixels per side.</p>}
              {photo && <>
                <PhotoCorners file={photo} points={corners} change={(next, transform) => {
                  setCorners(next);
                  if (next === serviceCorners) setOpacity(100);
                  setAlignment({ ...centered, transform });
                }} />
                {corners === serviceCorners && <p>Nine local crops selected · Center photo returns to whole-image projection.</p>}
                <label className="grid">Photo strength · {opacity}%
                  <input type="range" value={opacity} onChange={e => setOpacity(+e.target.value)} />
                </label>
                {(['horizontal', 'vertical', 'zoom'] as const).map(key =>
                  <label className="grid" key={key}>Photo {key} · {alignment[key]}%
                    <input type="range" min={key === 'zoom' ? 70 : -30} max={key === 'zoom' ? 170 : 30}
                      value={alignment[key]} onChange={e => setAlignment({ ...alignment, [key]: +e.target.value })} />
                  </label>)}
                <button onClick={() => { setCorners([]); setAlignment(centered); }}>Center photo</button>
                <button onClick={() => setPhoto(undefined)}>Remove photo</button>
              </>}
            </details>}
            <p className="text-sm text-slate-300">Drag to orbit. When isolated, right-drag or press Shift and the arrow keys to pan. Scroll or pinch to zoom. With the view focused, use arrows and + or −.</p>
          </>}
        </div>
        <section aria-labelledby="assembly-heading">
          <h2 id="assembly-heading" className="font-semibold mb-3">{internal ? 'Internal assemblies' : 'Exterior assemblies'}</h2>
          <div className="grid grid-cols-2 gap-2">
            {assets[view].nodes.map(part => <button key={part.id} aria-pressed={selected === part.id}
              onClick={() => {
                if (selected === 'board' && part.id !== selected && angle in closeups) setAngle('orbit');
                select(part.id);
              }}>{part.label}</button>)}
          </div>
          <div aria-live="polite" className="my-4">
            <h2 className="text-xl">{current.label}</h2>
            <p className="my-2 text-slate-300">{current.detail}</p>
            <Link to={'/explore/' + current.id}>Explore {current.label.toLowerCase()}</Link>
          </div>
          {active && <details className="text-sm text-slate-300">
            <summary>Photo sources and licenses</summary>
            <p>Exterior references from Lenovo’s E41-55 gallery · <a href="https://psref.lenovo.com/syspool/Sys/Image/Lenovo/Lenovo_E41_55/Lenovo_E41_55_CT1_01.png">Front</a> · <a href="https://psref.lenovo.com/syspool/Sys/Image/Lenovo/Lenovo_E41_55/Lenovo_E41_55_CT1_02.png">Rear</a></p>
            <p>Key legends from <a href="https://commons.wikimedia.org/wiki/File:LenovoKeyboard.jpg">Raysonho’s Lenovo keyboard</a> (CC0).</p>
            <p>Internal surfaces use original artwork and the owner’s E41-55 photo as a layout reference. Board routing and labels are illustrative. The study model retains its <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> license.</p>
            <p>Lighting from <a href="https://polyhaven.com/a/studio_small_08">Studio Small 08 by Sergej Majboroda</a> (CC0).</p>
          </details>}
        </section>
      </div>
    </section>
  );
}
