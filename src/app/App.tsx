import { Lab, ModeLinks } from '../features/labs/Lab';
import { Viewer } from "../features/viewer/Viewer";
import { useEffect, useRef } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { hardware, lessons, scenarios } from '../domain/content';

function Explore() {
  const { id } = useParams();
  const [query] = useSearchParams();
  const component = hardware.components.find(item => item.id === (id ?? 'memory'));
  const related = component ? lessons.filter(lesson => scenarios.some(scenario =>
    scenario.id === lesson.scenario && scenario.steps.some(step => step.focus.includes(component.id))
  )) : [];
  return (
    <>
      <h1>{component?.label ?? 'Component unavailable'}</h1>
      <p>Lenovo E41-55 · {hardware.mtm}</p>
      {related.length > 0 && <section className="mt-4" aria-labelledby="related-labs">
        <h2 id="related-labs" className="font-semibold">Related labs</h2>
        <ul>
          {related.map(lesson => <li key={lesson.scenario}>
            <Link to={{ pathname: `/lab/${lesson.scenario}`, search: query.toString() }}>{lesson.title}</Link>
          </li>)}
        </ul>
      </section>}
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
        </nav>
      </header>
      <main id="main" ref={main} tabIndex={-1} className="mx-auto max-w-5xl px-6 py-8">
        <Routes>
          <Route path="/viewer" element={<Viewer />} />
          <Route path="/" element={<Explore />} />
          <Route path="/explore/:id?" element={<Explore />} />
          <Route path="/lab/:id?" element={<Lessons />} />
          <Route path="*" element={<><h1>Page unavailable</h1><Link to="/explore">Explore hardware</Link></>} />
        </Routes>
      </main>
    </>
  );
}
