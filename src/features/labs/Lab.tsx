import { ThermalComparison } from './ThermalComparison';
import { ComponentDiagram, componentLabel } from './ComponentDiagram';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { lessons, scenarios } from '../../domain/content';

const evidenceRegister = 'https://github.com/ruthik5186/Laptop-Hardware-Explorer/blob/work/research/EVIDENCE_TABLE.md';
const modes = { beginner: 'Beginner', engineering: 'Engineering' } as const;

export function ModeLinks() {
  const [query] = useSearchParams();
  const active = query.get('mode') === 'engineering' ? 'engineering' : 'beginner';
  return <nav aria-label="Learning mode" className="mb-4 flex gap-4">
    {(Object.keys(modes) as Array<keyof typeof modes>).map(mode => {
      const next = new URLSearchParams(query);
      next.set('mode', mode);
      return <Link key={mode} to={{ search: next.toString() }} preventScrollReset
        aria-current={active === mode ? 'true' : undefined}>{modes[mode]}</Link>;
    })}
  </nav>;
}

type Scenario = typeof scenarios[number];
type Choice = Scenario['steps'][number]['choices'][number];

export function Lab({ lesson, scenario, simulation = false }: { simulation?: boolean; lesson: typeof lessons[number]; scenario: Scenario }) {
  const [query] = useSearchParams();
  const mode = query.get('mode') === 'engineering' ? 'engineering' : 'beginner';
  const [history, setHistory] = useState<Choice[]>([]);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const step = scenario.steps.find(item => item.id === (history.at(-1)?.target ?? scenario.start));

  useEffect(() => {
    if (moveFocus.current) {
      heading.current?.focus();
      moveFocus.current = false;
    }
  }, [history]);

  useEffect(() => {
    if (!playing || step?.choices.length !== 1) return;
    const choice = step.choices[0]!;
    const timer = window.setTimeout(() => {
      const destination = scenario.steps.find(item => item.id === choice.target);
      if (!destination) {
        setPlaying(false);
        setError(true);
        return;
      }
      if (destination.choices.length !== 1) {
        setPlaying(false);
        moveFocus.current = true;
      }
      setHistory(previous => [...previous, choice]);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [playing, step, scenario]);

  function navigate(next: Choice[]) {
    setPlaying(false);
    moveFocus.current = true;
    setRevealed(false);
    setError(false);
    setHistory(next);
  }

  return <article className="lab">
    <Link to={{ pathname: simulation ? '/simulate' : '/lab', search: query.toString() }}>{simulation ? 'All simulations' : 'All lessons'}</Link>
    <h1>{lesson.title}</h1>
    <ModeLinks />
    <p>{lesson.objective[mode]}</p>
    <p className="mt-2 text-sm text-slate-300">Engineering inference · {simulation ? 'Illustrative simulation. Playback does not show actual timing or measure your laptop.' : 'Guided example'}</p>

    {scenario.id.startsWith('diagnose-') && <p className="mt-2 text-sm">
      Simulated case only. No hardware scan runs. <a href={evidenceRegister.replace('EVIDENCE_TABLE', 'HARDWARE_DIAGNOSTICS')}>Diagnostic research</a>
    </p>}
    <section aria-labelledby="lab-step" className="my-5 rounded-lg border border-slate-600 bg-slate-800/40 p-4 sm:p-6">
      <h2 id="lab-step" ref={heading} tabIndex={-1} className="mb-2 text-lg font-semibold">
        Step {history.length + 1}
      </h2>
      {error && <p role="alert">This transition is unavailable. Go back or restart the lesson.</p>}
      {step ? <>
        <div aria-live="polite" aria-atomic="true">
          <p>{step.transcript[mode]}</p>
          {scenario.id === 'thermal' && <ThermalComparison path={history.map(item => item.target)} mode={mode} />}
          <p className="sr-only">In focus. {step.focus.map(id => componentLabel(id, mode)).join(', ')}.</p>
        </div>
        <ul aria-label="Components in focus" className="my-3 flex flex-wrap gap-x-4">
          {step.focus.map((id, index) => {
            const label = componentLabel(id, mode);
            return <li key={id}>
              <Link to={{ pathname: `/explore/${id}`, search: query.toString() }}
                aria-label={index === 0 ? `${label}, primary focus` : undefined}>{label}</Link>
            </li>;
          })}
        </ul>
        <p className="text-sm text-slate-300">Evidence {step.evidence.join(', ')} · <a href={evidenceRegister}>Evidence register</a></p>
        <div className="mt-4 flex flex-wrap gap-2">
          {simulation && step.choices.length === 1 && <button type="button" disabled={error}
            onClick={() => setPlaying(value => !value)}>{playing ? 'Pause' : 'Play'}</button>}
          {step.choices.map(choice => <button type="button" key={choice.action} disabled={error}
            onClick={() => {
              if (scenario.steps.some(item => item.id === choice.target)) navigate([...history, choice]);
              else setError(true);
            }}>{choice.label[mode]}</button>)}
        </div>
        {!step.choices.length && <div className="mt-3">
          {simulation && scenario.id === 'power' && step.id === 'load' &&
            <Link className="mb-3 block" to={{ pathname: '/simulate/startup', search: query.toString() }}>
              Continue to power-on and Windows startup
            </Link>}
          <h3 className="font-semibold">Self-check</h3>
          <p className="mb-2">{lesson.question[mode]}</p>
          <button type="button" aria-expanded={revealed} aria-controls="lab-answer"
            onClick={() => setRevealed(value => !value)}>{revealed ? 'Hide answer' : 'Reveal answer'}</button>
          <p id="lab-answer" className="mt-2" hidden={!revealed}>{lesson.answer[mode]}</p>
        </div>}
        <ComponentDiagram scenario={scenario.id} focus={step.focus} mode={mode} />
      </> : <p role="alert">The starting step is unavailable.</p>}
    </section>

    <div className="flex flex-wrap gap-2">
      <button type="button" disabled={!history.length} onClick={() => navigate(history.slice(0, -1))}>Back one step</button>
      <button type="button" onClick={() => navigate([])}>{simulation ? 'Reset simulation' : 'Restart lesson'}</button>
    </div>
    <details className="mt-4">
      <summary>Path transcript</summary>
      <ol className="list-decimal pl-6">
        {[scenario.start, ...history.map(choice => choice.target)].map((id, index) => (
          <li key={index}>
            {index > 0 && <strong className="block">{history[index - 1]?.label[mode]}</strong>}
            {scenario.steps.find(item => item.id === id)?.transcript[mode]}
          </li>
        ))}
      </ol>
    </details>
  </article>;
}
