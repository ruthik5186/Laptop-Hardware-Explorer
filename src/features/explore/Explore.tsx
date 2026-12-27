import { Link, useParams, useSearchParams } from 'react-router-dom';
import { hardware, lessons, scenarios } from '../../domain/content';
import { ModeLinks } from '../labs/Lab';
import { coolingParts, guides } from './guides';

const research = 'https://github.com/ruthik5186/Laptop-Hardware-Explorer/blob/work/research/';

// These guides explain a dependency of the listed lab. Step focus stays
// in the approved scenario graph so these links do not alter its transcript.
const labContext: Partial<Record<string, string>> = {
  board: 'startup', system: 'startup', 'bios-flash': 'startup', ec: 'startup',
  'drive-bay': 'startup', sata: 'startup', adapter: 'startup', 'dc-in': 'startup',
  'dimm-1': 'memory-read', 'dimm-2': 'memory-read', 'memory-circuits': 'memory-read',
};

export function Explore() {
  const { id } = useParams();
  const [query] = useSearchParams();
  const component = hardware.components.find(item => item.id === (id ?? 'memory'));
  const mode = query.get('mode') === 'engineering' ? 'engineering' : 'beginner';
  const guide = component && guides[component.id];
  const cooling = coolingParts.some(id => id === component?.id);
  const related = component ? lessons.filter(lesson => lesson.scenario === labContext[component.id] || scenarios.some(scenario =>
    scenario.id === lesson.scenario && scenario.steps.some(step => step.focus.includes(component.id))
  )) : [];
  return (
    <>
      <h1>{component?.label ?? 'Component unavailable'}</h1>
      <p>Lenovo E41-55 · {hardware.mtm}</p>
      <nav aria-label="Featured components" className="my-4 flex flex-wrap gap-x-4 gap-y-2">
        {Object.entries({ cpu: 'CPU', memory: 'RAM', hdd: 'Storage', fan: 'Cooling' }).map(([id, label]) =>
          <Link key={id} to={{ pathname: `/explore/${id}`, search: query.toString() }}
            aria-current={(id === component?.id || (id === 'fan' && cooling)) ? 'page' : undefined}>{label}</Link>)}
      </nav>
      {guide && <>
        <ModeLinks />
        {guide.map((passage, index) => <section key={passage.heading} aria-labelledby={`guide-${index}`}
          className="mb-4 rounded-lg border border-slate-600 bg-slate-800/40 p-4 sm:p-6">
          <h2 id={`guide-${index}`} className="mb-2 text-lg font-semibold">{passage.heading}</h2>
          <p>{passage[mode]}</p>
          <p className="mt-2 text-sm"><a href={research + passage.source.file}>{passage.source.label}</a></p>
        </section>)}
      </>}
      {cooling && <nav aria-label="Cooling components" className="my-4 flex flex-wrap gap-x-4 gap-y-2">
        {coolingParts.map(id => <Link key={id} to={{ pathname: `/explore/${id}`, search: query.toString() }}
          aria-current={id === component?.id ? 'page' : undefined}>
          {hardware.components.find(item => item.id === id)?.label}
        </Link>)}
      </nav>}
      {related.length > 0 && <section className="mt-4" aria-labelledby="related-labs">
        <h2 id="related-labs" className="font-semibold">Related labs</h2>
        <ul>
          {related.map(lesson => <li key={lesson.scenario}>
            <Link to={{ pathname: `/lab/${lesson.scenario}`, search: query.toString() }}>{lesson.title}</Link>
          </li>)}
        </ul>
      </section>}
      {guide && related.length === 0 && <p className="mt-4 text-sm text-slate-300">
        A dedicated lab for this component is pending. <Link to={{ pathname: '/lab', search: query.toString() }}>Browse available labs</Link>
      </p>}
      <details>
        <summary>Browse components</summary>
        <ul>
          {hardware.components.map(item => (
            <li key={item.id}>
              <Link to={{ pathname: `/explore/${item.id}`, search: query.toString() }}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
