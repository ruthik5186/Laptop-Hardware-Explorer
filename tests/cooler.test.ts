import { Box3, BoxGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { it, expect } from 'vitest';
import { addClampDetails, copperPatina } from '../src/features/viewer/cooler';
import { finishMetal, machiningMap } from '../src/features/viewer/finishes';
import { projection, serviceCorners } from '../src/features/viewer/projection';

function portraitError(x: number, z: number, px: number, py: number) {
  const m = projection(serviceCorners)!;
  const u = .5+x/.330, v = .5+z/.230;
  const w = m[6]!*u + m[7]!*v + 1;
  return Math.hypot((m[0]!*u+m[1]!*v+m[2]!)*697/w-px, (m[3]!*u+m[4]!*v+m[5]!)*942/w-py);
}

it('fits the four visible clamp marks and sealed pipe tip to the portrait', () => {
  const group = new Group();
  addClampDetails(group);
  const marks = group.children.filter(child => child.name === 'Pressed centre');
  const pixels = [[358,257],[357,166],[305,222],[305,205]] as const;
  expect(marks).toHaveLength(pixels.length);
  marks.forEach((child,i) => {
    const { x,z } = new Box3().setFromObject(child).getCenter(new Vector3());
    const [px,py] = pixels[i]!;
    expect(portraitError(x,z,px,py)).toBeLessThan(1);
  });
  const tip = group.getObjectByName('Pinched copper tip') as Mesh;
  const bounds = new Box3().setFromObject(tip);
  expect(portraitError(bounds.min.x, .00264,331,290)).toBeLessThan(2);
  expect(bounds.max.x).toBeGreaterThan(.0783);
  expect(bounds.min.y).toBeGreaterThan(.01035);
  expect(group.children.every(child => child.userData.inspectionOnly)).toBe(true);
  const normal = tip.geometry.getAttribute('normal');
  expect(normal.getY(0)).toBeGreaterThan(.9);
});

it('adds reproducible colour variation while preserving brushed relief', () => {
  const mesh = new Mesh(new BoxGeometry(.054,.0015,.03).translate(.1,.0096,0),new MeshStandardMaterial());
  const brushed = machiningMap();
  finishMetal(mesh, brushed);
  const relief = mesh.geometry.getAttribute('uv1');
  const map = copperPatina(mesh);
  expect(mesh.geometry.getAttribute('uv1')).toBe(relief);
  expect(mesh.material.bumpMap).toBe(brushed);
  expect(mesh.material.roughnessMap).toBe(brushed);
  expect(mesh.material.map).toBe(map);
  const colour = mesh.geometry.getAttribute('uv');
  for (const value of colour.array) expect(Math.abs(value-.5)).toBeCloseTo(.5,5);
  expect(new Set(map.image.data!.filter((_,i) => i%4===0)).size).toBeGreaterThan(50);
  expect(map.image.data!.slice(0,128)).toEqual(copperPatina(mesh).image.data!.slice(0,128));
});
