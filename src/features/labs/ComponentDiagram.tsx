import { diagnostics } from '../../domain/diagnostics';
import { useId } from 'react';
import { bindings, hardware } from '../../domain/content';

type Mode = keyof typeof bindings[number]['label'];

export function componentLabel(id: string, mode: Mode) {
  return bindings.find(item => item.component === id)?.label[mode]
    ?? hardware.components.find(item => item.id === id)?.label ?? id;
}

const diagrams: Partial<Record<string, { title: string; components: string[]; description: string; connector: string }>> = {
  ...Object.fromEntries(diagnostics.map(item => [item.id, {
    title: 'Components to consider',
    components: item.focus,
    description: 'Highlights show which parts the observation concerns. A highlighted part may still be working.',
    connector: '',
  }])),
  power: {
    title: 'Supply and loads',
    components: ['adapter', 'charging', 'battery', 'regulator', 'cpu', 'memory'],
    description: 'The adapter or battery supplies the regulators. The processor and RAM are separate loads. The groups below show roles, not wiring.',
    connector: '',
  },
  data: {
    title: 'Storage read',
    components: ['cpu', 'memory', 'sata', 'hdd'],
    description: 'The request goes to the drive. The payload returns through the controller to RAM for the processor to use.',
    connector: '↔',
  },
  'memory-read': {
    title: 'Memory request',
    components: ['cpu', 'memory-controller', 'memory'],
    description: 'The processor can use a cached value or exchange requests and data with RAM through the memory controller.',
    connector: '↔',
  },
  startup: {
    title: 'Startup handoff',
    components: ['system', 'uefi', 'hdd', 'memory', 'cpu'],
    description: 'Power-on leads to firmware checks. With a usable boot option, code from storage is loaded into memory and the processor runs it.',
    connector: '→',
  },
  'thermal-fault': {
    title: 'Cooling path',
    components: ['cpu', 'thermal-interface', 'heatpipe', 'heatsink', 'fan'],
    description: 'Heat crosses the processor contact, travels through the heatpipe and leaves the fins in air moved by the fan.',
    connector: '→',
  },
};

export function ComponentDiagram({ scenario, focus, mode }: {
  scenario: string;
  focus: readonly string[];
  mode: Mode;
}) {
  const captionId = useId();
  const diagram = diagrams[scenario === 'thermal' ? 'thermal-fault' : scenario];
  if (!diagram || !focus.length || focus.some(id => !diagram.components.includes(id))) return null;

  return <figure aria-labelledby={captionId} className="lab-diagram">
    <figcaption id={captionId} className="font-semibold">{diagram.title} · Functional diagram</figcaption>
    <p className="mt-1 text-sm text-slate-300">{diagram.description}</p>
    <ol aria-hidden="true" className="lab-diagram-path">
      {diagram.components.map((id, index) => {
        const primary = id === focus[0];
        const active = focus.includes(id);
        return <li key={id}>
          {index > 0 && diagram.connector && <span className="lab-diagram-arrow">{diagram.connector}</span>}
          <div data-focus={primary ? 'primary' : active ? 'supporting' : 'inactive'} className="lab-diagram-node">
            <strong>{componentLabel(id, mode)}</strong>
            {active && <span>{primary ? 'Primary focus' : 'Also in focus'}</span>}
          </div>
        </li>;
      })}
    </ol>
  </figure>;
}
