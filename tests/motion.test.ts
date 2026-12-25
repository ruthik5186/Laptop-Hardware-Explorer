import { finishPlatter } from '../src/features/viewer/platter';
import { expect, it } from 'vitest';
import { BoxGeometry, CylinderGeometry, MeshPhysicalMaterial, Group, Mesh, MeshStandardMaterial, Texture } from 'three';
import { batchSolids, faceFilter } from '../src/features/viewer/motion';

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

it('filters only back-facing triangles and restores every index for transparency', () => {
  const geometry = new BoxGeometry(2, 2, 2);
  const index = geometry.index!;
  const original = Array.from(index.array);
  const filter = faceFilter(geometry);
  const visible = () => Array.from(index.array.slice(0, geometry.drawRange.count));
  filter(0, 4, 0, false);
  expect(visible()).toEqual(original.slice(12, 18));
  filter(0, -4, 0, false);
  expect(visible()).toEqual(original.slice(18, 24));
  filter(1, 4, 0, false);
  expect(visible()).toEqual([...original.slice(0, 6), ...original.slice(12, 18)]);
  filter(4, 4, 4, false);
  expect(geometry.drawRange.count).toBe(18);
  filter(4, 4, 4, true);
  expect(visible()).toEqual(original);
});

it('keeps platter tangents perpendicular and the cutaway material identifiable', () => {
  const mesh = new Mesh(new CylinderGeometry(1, 1, .1, 48).translate(2, 0, -3),
    new MeshStandardMaterial({ name: 'Polished platter' }));
  finishPlatter(mesh);
  expect(mesh.material.name).toBe('Polished platter');
  expect(mesh.material).toBeInstanceOf(MeshPhysicalMaterial);
  const tangent = mesh.geometry.getAttribute('tangent');
  const normal = mesh.geometry.getAttribute('normal');
  for (let i = 0; i < tangent.count; i++) {
    expect(Math.hypot(tangent.getX(i), tangent.getZ(i))).toBeCloseTo(1, 5);
    expect(tangent.getX(i)*normal.getX(i) + tangent.getZ(i)*normal.getZ(i)).toBeCloseTo(0, 5);
  }
});
