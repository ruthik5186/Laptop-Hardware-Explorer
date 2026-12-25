import { expect, it } from 'vitest';
import { projection, serviceCorners, type Point } from '../src/features/viewer/projection';

it('registers all four E41-55 corners in an oblique photograph', () => {
  const corners: Point[] = [[.14,.09],[.86,.04],[.97,.94],[.02,.86]];
  const [a,b,c,d,e,f,g,h] = projection(corners)! as [number,number,number,number,number,number,number,number,number];
  for (const [i, [x,y]] of ([[0,0],[1,0],[1,1],[0,1]] as Point[]).entries()) {
    const w = g*x+h*y+1;
    expect((a*x+b*y+c)/w).toBeCloseTo(corners[i]![0], 6);
    expect((d*x+e*y+f)/w).toBeCloseTo(corners[i]![1], 6);
  }
});

it('rejects incomplete, mirrored, crossed and degenerate outlines', () => {
  expect(projection([])).toBeNull();
  expect(projection([[0,0],[0,1],[1,1],[1,0]])).toBeNull();
  expect(projection([[0,0],[1,1],[1,0],[0,1]])).toBeNull();
  expect(projection([[0,0],[1,0],[1,0],[0,1]])).toBeNull();
});

it('maps assembly landmarks into the portrait service-photo reference', () => {
  const m = projection(serviceCorners)!;
  // Plan coordinates in mm, then approximate pixel positions read from the reference.
  for (const [x,y,px,py] of [
    [58,58,170,337], [-109,-70,517,780], [-24,-94,584,545],
    [-25,-44,446,551], [94,-62,496,222], [103,0,324,207],
  ] as const) {
    const u = .5 + x / 330, v = .5 - y / 230;
    const w = m[6]!*u + m[7]!*v + 1;
    const mappedX = (m[0]!*u + m[1]!*v + m[2]!) * 697 / w;
    const mappedY = (m[3]!*u + m[4]!*v + m[5]!) * 942 / w;
    expect(Math.hypot(mappedX - px, mappedY - py)).toBeLessThan(10);
  }
});
