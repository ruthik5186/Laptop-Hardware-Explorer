import { expect, it } from 'vitest';
import { BoxGeometry, Group, Mesh, MeshStandardMaterial, Texture } from 'three';
import { batchSolids } from '../src/features/viewer/motion';

it('batches the same faces with linear colours and keeps maps and fine details separate', () => {
  const group = new Group();
  const solid = (color: number) => new Mesh(new BoxGeometry(), new MeshStandardMaterial({ color }));
  const first = solid(0xb48031);
  const second = solid(0x192229);
  second.geometry.translate(1, 0, 0);
  const mapped = solid(0xffffff);
  mapped.material.map = new Texture();
  const pin = solid(0xcccccc);
  pin.material.name = 'Contacts';
  group.add(first, second, mapped, pin);
  batchSolids(group, ['Contacts']);
  expect(group.children).toHaveLength(5);
  expect(mapped.userData.batched).toBeUndefined();
  expect(pin.userData.batched).toBeUndefined();
  const batch = group.children[4] as Mesh;
  expect(batch.visible).toBe(false);
  expect(batch.userData.motionBatch).toBe(true);
  const combined = batch.geometry;
  let offset = 0;
  for (const source of [first, second]) {
    expect(source.userData.batched).toBe(true);
    const geometry = source.geometry;
    for (let i = 0; i < geometry.index!.count; i++) {
      const from = geometry.index!.getX(i);
      const to = combined.index!.getX(offset++);
      for (const name of ['position', 'normal']) {
        const a = geometry.getAttribute(name);
        const b = combined.getAttribute(name);
        expect([b.getX(to), b.getY(to), b.getZ(to)]).toEqual([a.getX(from), a.getY(from), a.getZ(from)]);
      }
      const color = combined.getAttribute('color');
      expect([color.getX(to), color.getY(to), color.getZ(to)])
        .toEqual(source.material.color.toArray().map(Math.fround));
    }
  }
  expect(combined.index!.count).toBe(offset);
});
