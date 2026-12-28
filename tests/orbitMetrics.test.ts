import { expect, test } from 'vitest';
import { medianRates } from '../src/features/viewer/orbitMetrics';

test('reports median FPS for odd and even sample counts without crossing windows', () => {
  expect(medianRates([0, 20, 60, 160, 10000, 10020, 10060], 2)).toEqual(['25.0', '37.5']);
});

test('does not invent samples for empty windows, repeated times or partial intervals', () => {
  expect(medianRates([-5, 5, 5, 10000, 30000, 30050, 40000], 4))
    .toEqual(['n/a', 'n/a', 'n/a', '20.0']);
});
