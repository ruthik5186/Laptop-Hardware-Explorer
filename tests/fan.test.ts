import { Box3, BoxGeometry, Group, Mesh, MeshStandardMaterial, TubeGeometry, Vector3 } from 'three';
import { expect, it } from 'vitest';
import { addFanHarness } from '../src/features/viewer/fan';
import { batchSolids } from '../src/features/viewer/motion';
import { projection, serviceCorners } from '../src/features/viewer/projection';

it('routes all four leads into the plug, over the rim and clear of the intake', () => {
  const fan = new Group();
  addFanHarness(fan);
  const plug = new Box3().setFromObject(fan.getObjectByName('Fan plug')!);
  const boot = new Box3().setFromObject(fan.getObjectByName('Cable boot')!);
  const leads = fan.children.filter(child => child.name === 'Insulated lead');
  expect(leads).toHaveLength(4);
  for (const lead of leads) {
    const tube = (lead as Mesh<TubeGeometry>).geometry;
    const { path } = tube.parameters;
    expect(boot.containsPoint(path.getPoint(0))).toBe(true);
    expect(plug.containsPoint(path.getPoint(1))).toBe(true);
    const p = tube.getAttribute('position');
    let clearance = Infinity;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i)*1000, z = p.getZ(i)*1000;
      if (x >= 22 && z <= -19) clearance = Math.min(clearance, p.getY(i)*1000-11.6);
      expect(Math.hypot(x-57.85,z+57.49)).toBeGreaterThan(24.1);
    }
    expect(clearance).toBeGreaterThan(0);
    expect(clearance).toBeLessThan(1);
  }
  const m = projection(serviceCorners)!;
  const { x, z } = plug.getCenter(new Vector3());
  const u = .5+x/.33, v = .5+z/.23;
  const w = m[6]!*u+m[7]!*v+1;
  const px = (m[0]!*u+m[1]!*v+m[2]!)*697/w;
  const py = (m[3]!*u+m[4]!*v+m[5]!)*942/w;
  expect(Math.hypot(px-289,py-432)).toBeLessThan(4);
});

it('keeps the harness out of assembly motion batches', () => {
  const fan = new Group();
  addFanHarness(fan);
  const harness = fan.children.slice();
  for (let i=0;i<2;i++) fan.add(new Mesh(new BoxGeometry(), new MeshStandardMaterial()));
  batchSolids(fan);
  expect(fan.children.at(-1)!.userData.motionBatch).toBe(true);
  expect(harness.every(part => part.userData.inspectionOnly && !part.userData.batched)).toBe(true);
});
