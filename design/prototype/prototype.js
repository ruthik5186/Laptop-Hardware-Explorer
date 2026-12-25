const main = document.querySelector("main");
const modes = ["beginner", "engineering"];
const state = { view: "diagram", filter: "", scenario: null, history: [], answer: false, origin: null, timer: null };
const [catalog, learning] = await Promise.all(
  ["catalog", "learning"].map(async name => {
    const response = await fetch(`../../architecture/${name}.json`);
    if (!response.ok) throw new Error(`Could not load ${name}`);
    return response.json();
  }),
).catch(() => []);
if (!catalog || !learning) {
  main.innerHTML = "<h1>Wireframe unavailable</h1><p>Serve the repository root over HTTP and reload this page.</p>";
} else {
  start();
}

function escape(value) {
  return String(value).replace(/[&<>"']/g, char => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]
  ));
}

function route() {
  const [path, search] = location.hash.slice(1).split("?");
  const requested = new URLSearchParams(search).get("mode");
  return { path: path || "/explore/memory", mode: modes.includes(requested) ? requested : "beginner" };
}

function href(path, mode = route().mode) {
  return `#${path}?mode=${mode}`;
}

function link(path, label, attrs = "") {
  return `<a href="${href(path)}" ${attrs}>${escape(label)}</a>`;
}

function button(action, label, attrs = "") {
  return `<button data-action="${escape(action)}" ${attrs}>${escape(label)}</button>`;
}

function title(label) {
  return `<h1 tabindex="-1">${escape(label)}</h1>`;
}

function component(id) {
  return catalog.components.find(entry => entry.id === id);
}

function componentLabel(id) {
  const binding = learning.bindings.find(entry => entry.component === id);
  return binding?.label[route().mode] ?? component(id).label;
}

function componentList(selected) {
  const matches = catalog.components.filter(entry =>
    componentLabel(entry.id).toLowerCase().includes(state.filter.toLowerCase()),
  );
  return matches.length
    ? `<ul class="components">${matches.map(entry => `<li>${link(
      `/explore/${entry.id}`, componentLabel(entry.id), entry.id === selected ? 'aria-current="true"' : "",
    )}</li>`).join("")}</ul>`
    : `<p role="status">No matching components.</p>${button("clear", "Clear search")}`;
}

function viewPanel(ids, canStudy = true) {
  const panel = ids.map(id => link(`/explore/${id}`, componentLabel(id)));
  const connections = catalog.relationships.filter(edge =>
    ids.includes(edge.origin) && ids.includes(edge.target),
  );
  const connectionsMarkup = connections.length
    ? `<ul class="connections">${connections.map(edge => `<li>
        ${escape(componentLabel(edge.origin))} → ${escape(componentLabel(edge.target))}
        <small> · ${escape(edge.kind)}</small></li>`).join("")}</ul>`
    : "<p class='meta'>No catalog connections between the highlighted components.</p>";
  return `<section class="panel" aria-label="Hardware view">
    <h2>Hardware view</h2>
    <div class="switch" role="group" aria-label="View">
      ${button("diagram", "Diagram", `aria-pressed="${state.view === "diagram"}"`)}
      ${button("list", "List", `aria-pressed="${state.view === "list"}"`)}
      ${canStudy ? button("study", "3D study", `aria-pressed="${state.view === "study"}"`) : ""}
    </div>
    ${state.view === "study" && canStudy ? '<p class="notice" role="status">3D study unavailable. The functional diagram is still available.</p>' : ""}
    ${state.view === "list" ? `<ul>${panel.map(item => `<li>${item}</li>`).join("")}</ul>`
      : `<div class="diagram"><small>Functional diagram</small><div>${panel.join(" <span aria-hidden='true'>·</span> ")}</div>${connectionsMarkup}</div>`}
    </section>`;
}

function explore(id) {
  const selected = component(id ?? "memory");
  if (!selected) return title("Component unavailable") + link("/explore/memory", "Browse components");
  const facts = selected.claims.filter(claim => claim.scope === "observed" || claim.scope === "reported");
  const comparison = selected.claims.filter(claim => !facts.includes(claim));
  const claimList = claims => `<ul>${claims.map(claim => `<li>${escape(claim.key.replaceAll("-", " "))} ·
    ${escape(claim.value ?? "Unknown")}${claim.unit ? " " + escape(claim.unit) : ""} ·
    ${escape(claim.scope)} · ${link(`/sources/${claim.source}`, claim.source, "data-source")}</li>`).join("")}</ul>`;
  return `${title(componentLabel(selected.id))}
    <div class="layout explore">
      <section class="panel"><h2>Components</h2>
        <label for="search">Search components</label>
        <input id="search" type="search" value="${escape(state.filter)}">
        <div id="matches">${componentList(selected.id)}</div>
      </section>
      ${viewPanel([...new Set(["cpu", "memory", "hdd", "fan", selected.id])])}
      <section class="panel"><h2>Component details</h2>
        ${selected.id === "memory" && route().mode === "beginner" ? "<p>Working memory holds the information the processor is using. Both memory channels are active.</p>" : ""}
        ${facts.length ? claimList(facts) : "<p>See published details and evidence gaps below.</p>"}
        ${comparison.length ? `<details><summary>Published details and evidence gaps</summary>${claimList(comparison)}</details>` : ""}
        ${selected.id === "memory" ? link("/lab/memory-read", "Open memory-read lesson") : ""}
      </section>
    </div>`;
}

function lab(id) {
  const { mode } = route();
  if (!id) return title("Lessons") + `<div class="layout lab">${learning.lessons.map(
    lesson => `<article class="panel"><h2>${link(`/lab/${lesson.scenario}`, lesson.title)}</h2><p>${escape(lesson.objective[mode])}</p></article>`,
  ).join("")}</div>`;
  const lesson = learning.lessons.find(entry => entry.scenario === id);
  if (!lesson) return title("Lesson unavailable") + link("/lab", "Browse lessons");
  const scenario = learning.scenarios.find(entry => entry.id === id);
  if (state.scenario !== id) {
    state.scenario = id;
    state.history = [scenario.start];
    state.answer = false;
  }
  const steps = state.history.map(key => scenario.steps.find(entry => entry.id === key));
  const step = steps.at(-1);
  const choices = step.choices;
  return `${title(lesson.title)}
    ${link("/lab", "All lessons")}
    <p>${escape(lesson.objective[mode])}</p>
    <div class="layout lab">
      <section class="panel">
        <h2 id="step" tabindex="-1">Step ${steps.length} · ${escape(step.id.replaceAll("-", " "))}</h2>
        <p>${escape(step.transcript[mode])}</p>
        ${choices.length ? `<div class="actions" aria-label="Choose what happens next">
          ${choices.map(choice => button(`choice:${choice.action}`, choice.label[mode])).join("")}</div>`
          : `<h3>Check your understanding</h3><p>${escape(lesson.question[mode])}</p>
            ${button("answer", state.answer ? "Hide answer" : "Reveal answer", `aria-expanded="${state.answer}" aria-controls="answer"`)}
            <p id="answer" ${state.answer ? "" : "hidden"}>${escape(lesson.answer[mode])}</p>`}
        <div class="actions">
          ${button("back", "Back one step", steps.length === 1 ? "disabled" : "")}
          ${state.timer ? button("pause", "Pause") : choices.length === 1 ? button("play", "Play") : ""}
          ${button("reset", "Reset lesson")}
        </div>
      </section>
      <section class="panel">
        <h2>Transcript</h2>
        <ol>${steps.map(item => `<li>${escape(item.transcript[mode])}</li>`).join("")}</ol>
        <h3>Step evidence</h3>
        <div class="actions">${step.evidence.map(source => link(`/sources/${source}`, source, "data-source")).join("")}</div>
      </section>
      ${viewPanel(step.focus)}
    </div>`;
}

function sources(id) {
  const items = [
    ["U09", "CPU-Z screenshots", "../../research/CPU_Z_RESULTS.md"],
    ["U08", "LaptopCheck output", "../../research/DEVICE_RESULTS.md"],
    ["S59", "Lenovo model sheet", "https://psref.lenovo.com/api/model/pdfexport/singleModel?model_code=82FJ00A0IH&country_code=IN"],
  ];
  if (!id) return title("Sources") + `<ul>${items.map(([key, label]) =>
    `<li>${link(`/sources/${key}`, label)}</li>`).join("")}</ul>`;
  const [key, label, url] = items.find(item => item[0] === id)
    ?? [id, "Evidence register", "../../research/EVIDENCE_TABLE.md"];
  return `${title(`${label} · ${key}`)}
    <p><a href="${escape(url)}">Read source or research summary</a></p>
    ${link(state.origin?.path ?? "/explore/memory", state.origin ? "Return to previous view" : "Browse components")}`;
}

function render(focus) {
  const { path, mode } = route();
  const [, area, id] = path.split("/");
  for (const nav of document.querySelectorAll("[data-route]")) {
    nav.href = href(nav.dataset.route, mode);
    nav.toggleAttribute("aria-current", nav.dataset.route.split("/")[1] === area);
    if (nav.hasAttribute("aria-current")) nav.setAttribute("aria-current", "page");
  }
  for (const control of document.querySelectorAll("[data-mode]")) {
    control.setAttribute("aria-pressed", control.dataset.mode === mode);
  }
  main.innerHTML = area === "explore" ? explore(id)
    : area === "lab" ? lab(id)
    : area === "sources" ? sources(id)
    : title("Page unavailable") + link("/explore/memory", "Browse components");
  if (focus) {
    const target = main.querySelector(focus) ?? main.querySelector("h1");
    target?.focus();
  }
}

function start() {
  let previousPath = route().path;
  let pendingFocus = "h1";
  if (!location.hash) history.replaceState(null, "", href(previousPath));
  render();
  addEventListener("hashchange", () => {
    const nextPath = route().path;
    if (nextPath !== previousPath) {
      stopPlayback();
      if (state.origin?.path !== nextPath) pendingFocus = "h1";
      if (state.origin?.path === nextPath) {
        pendingFocus = `a[data-source][href="${CSS.escape(href(state.origin.sourcePath))}"]`;
        state.origin = null;
      }
    }
    render(pendingFocus);
    pendingFocus = "h1";
    previousPath = nextPath;
  });
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    main.focus();
  });
  main.addEventListener("input", event => {
    if (event.target.id !== "search") return;
    state.filter = event.target.value;
    const id = route().path.split("/")[2];
    main.querySelector("#matches").innerHTML = componentList(id);
  });
  document.addEventListener("click", event => {
    const control = event.target.closest("[data-mode], [data-source], [data-action]");
    if (!control) return;
    if (control.dataset.mode) {
      if (control.dataset.mode === route().mode) return;
      pendingFocus = null;
      location.hash = href(route().path, control.dataset.mode);
      return;
    }
    if (control.hasAttribute("data-source")) {
      state.origin = { path: route().path, sourcePath: control.hash.slice(1).split("?")[0] };
      return;
    }
    perform(control.dataset.action);
  });
}

function currentScenario() {
  return learning.scenarios.find(entry => entry.id === state.scenario);
}

function stopPlayback() {
  clearTimeout(state.timer);
  state.timer = null;
}

function advance(action) {
  const step = currentScenario().steps.find(entry => entry.id === state.history.at(-1));
  const choice = step.choices.find(entry => entry.action === action);
  if (choice) state.history.push(choice.target);
  state.answer = false;
}

function play() {
  state.timer = setTimeout(() => {
    const step = currentScenario().steps.find(entry => entry.id === state.history.at(-1));
    stopPlayback();
    if (step.choices.length === 1) advance(step.choices[0].action);
    const next = currentScenario().steps.find(entry => entry.id === state.history.at(-1));
    if (next.choices.length === 1) {
      play();
      render('[data-action="pause"]');
    } else {
      render("#step");
    }
  }, 700);
}

function perform(action) {
  if (["diagram", "list", "study"].includes(action)) {
    state.view = action;
    render(`[data-action="${action}"]`);
    return;
  }
  if (action === "clear") {
    state.filter = "";
    render("#search");
    return;
  }
  stopPlayback();
  if (action === "play") {
    play();
    render('[data-action="pause"]');
  } else if (action === "pause") {
    render('[data-action="play"]');
  } else if (action === "answer") {
    state.answer = !state.answer;
    render('[data-action="answer"]');
  } else {
    if (action === "reset") state.history = [currentScenario().start];
    if (action === "back") state.history.pop();
    if (action.startsWith("choice:")) advance(action.slice(7));
    state.answer = false;
    render("#step");
  }
}
