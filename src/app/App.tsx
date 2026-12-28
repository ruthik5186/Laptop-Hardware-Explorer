import { Explore } from '../features/explore/Explore';
import { Lab, ModeLinks } from '../features/labs/Lab';
import { Viewer } from "../features/viewer/Viewer";
import { useEffect, useRef } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { lessons, scenarios } from '../domain/content';
import { flows } from '../domain/flows';

function Simulations() {
  const { id } = useParams();
  const [query] = useSearchParams();
  const flow = flows.find(item => item.scenario.id === id);
  if (flow) return <Lab key={id} {...flow} simulation />;
  return <>
    <h1>{id ? 'Simulation unavailable' : 'Simulations'}</h1>
    <ModeLinks />
    {[
      { title: 'System simulations', diagnostic: false },
      { title: 'Hardware diagnostics', diagnostic: true },
    ].map(({ title, diagnostic }) => <section key={title} className="mb-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      {diagnostic && <p>Choose a simulated observation. These cases do not scan your laptop or identify a failed part.</p>}
      <ul>{flows.filter(({ scenario }) => scenario.id.startsWith('diagnose-') === diagnostic)
        .map(({ lesson }) => <li key={lesson.scenario}>
          <Link to={{ pathname: '/simulate/' + lesson.scenario, search: query.toString() }}>{lesson.title}</Link>
          <p>{lesson.objective[query.get('mode') === 'engineering' ? 'engineering' : 'beginner']}</p>
        </li>)}</ul>
    </section>)}
  </>;
}

function Lessons() {
  const { id } = useParams();
  const [query] = useSearchParams();
  const lesson = lessons.find(item => item.scenario === id);
  const scenario = scenarios.find(item => item.id === id);
  if (lesson && scenario) return <Lab key={scenario.id} lesson={lesson} scenario={scenario} />;
  return (
    <>
      <h1>{id ? 'Lesson unavailable' : 'Lessons'}</h1>
      <ModeLinks />
      <ul>
        {lessons.map(item => (
          <li key={item.scenario}>
            <Link to={{ pathname: `/lab/${item.scenario}`, search: query.toString() }}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export function App() {
  const { pathname, search } = useLocation();
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    if (document.activeElement !== document.body) main.current?.focus();
  }, [pathname]);
  return (
    <>
      <a className="skip" href="#main" onClick={event => {
        event.preventDefault();
        main.current?.focus();
      }}>Skip to content</a>
      <header className="border-b border-slate-700 px-6 py-4">
        <strong>Inside My Laptop</strong>
        <nav aria-label="Main navigation" className="mt-2 flex flex-wrap gap-4">
          <NavLink to={{ pathname: '/explore', search }}>Explore</NavLink>
          <NavLink to="/viewer">Laptop viewer</NavLink>
          <NavLink to={{ pathname: '/lab', search }}>Lessons</NavLink>
          <NavLink to={{ pathname: '/simulate', search }}>Simulations</NavLink>
        </nav>
      </header>
      <main id="main" ref={main} tabIndex={-1} className="mx-auto max-w-5xl px-6 py-8">
        <Routes>
          <Route path="/viewer" element={<Viewer />} />
          <Route path="/" element={<Explore />} />
          <Route path="/explore/:id?" element={<Explore />} />
          <Route path="/lab/:id?" element={<Lessons />} />
          <Route path="/simulate/:id?" element={<Simulations />} />
          <Route path="*" element={<><h1>Page unavailable</h1><Link to="/explore">Explore hardware</Link></>} />
        </Routes>
      </main>
    </>
  );
}
