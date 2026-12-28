import { expect, test } from 'vitest';
import { thermalComparison } from '../src/domain/thermal';

test('relative rises distinguish contact from airflow across both loads', () => {
  for (const [load, power] of [['light', 1], ['heavy', 2]] as const) {
    const normal = thermalComparison([load, 'good', 'clear']);
    expect(normal.cpu).toBe(2 * power);
    expect(normal.fins).toBe(power);
    for (const contact of ['good', 'poor']) {
      for (const air of ['clear', 'restricted']) {
        const result = thermalComparison([load, contact, air]);
        expect(result.referenceCpu).toBe(normal.cpu);
        expect(result.referenceFins).toBe(normal.fins);
        expect(result.cpu - result.fins).toBe(power * (contact === 'poor' ? 3 : 1));
        expect(result.fins).toBe(power * (air === 'restricted' ? 3 : 1));
      }
    }
  }
});
