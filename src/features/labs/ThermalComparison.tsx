import { thermalComparison } from '../../domain/thermal';

export function ThermalComparison({ path, mode }: {
  path: string[];
  mode: 'beginner' | 'engineering';
}) {
  const { load, toFins, toAir, cpu, fins, referenceCpu, referenceFins } = thermalComparison(path);
  const rows = [
    { label: 'CPU', value: cpu, reference: referenceCpu },
    { label: 'Heatsink fins', value: fins, reference: referenceFins },
  ];
  return <figure className="my-3 rounded-lg border border-slate-600 p-3">
    <figcaption className="font-semibold">Relative rise above room temperature</figcaption>
    <p className="text-sm text-slate-300">Illustrative points after temperatures settle. Higher means warmer.</p>
    <p className="my-2">{load === 2 ? 'Heavy' : 'Light'} workload · {toFins === 3 ? 'Poor' : 'Good'} contact · {toAir === 3 ? 'Restricted' : 'Clear'} airflow</p>
    {rows.map(({ label, value, reference }) => <div key={label} className="mb-2">
      <p><strong>{label} {value}</strong> · Reference {reference}</p>
      <div aria-hidden="true" className="relative my-1 h-3 rounded bg-slate-700">
        <div className="h-full rounded bg-amber-300" style={{ width: value / 12 * 100 + '%' }} />
        <span className="absolute -top-0.5 h-4 w-1 bg-white ring-1 ring-slate-900" style={{ left: reference / 12 * 100 + '%' }} />
      </div>
    </div>)}
    <p className="text-sm text-slate-300">White marks show good contact and clear airflow at the same workload. These settings apply until you change them.</p>
    {mode === 'engineering' && <p className="mt-2 text-sm">
      Steady state, one heat path. Relative power × resistance gives temperature rise.
      Fins = {load} × {toAir} = {fins}. CPU = {fins} + {load} × {toFins} = {cpu}.
    </p>}
  </figure>;
}
