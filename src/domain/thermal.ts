// Dimensionless steady-state example. All CPU heat exits through the fins.
// Before a decision, use the reference setting for that part of the path.
export function thermalComparison(path: readonly string[]) {
  const load = path.includes('heavy') ? 2 : 1;
  const toFins = path.includes('poor') ? 3 : 1;
  const toAir = path.includes('restricted') ? 3 : 1;
  const fins = load * toAir;
  const cpu = fins + load * toFins;
  return { load, toFins, toAir, cpu, fins, referenceCpu: load * 2, referenceFins: load };
}
