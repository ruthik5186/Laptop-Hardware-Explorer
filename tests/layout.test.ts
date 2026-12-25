import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { assets, layout } from '../src/features/viewer/parts';

type Glb = {
  nodes: { name: string; mesh: number }[];
  materials: { name: string }[];
  meshes: { primitives: { material: number; attributes: { POSITION: number } }[] }[];
  accessors: { min: number[]; max: number[] }[];
};

it('keeps the underside diagram and photo projection aligned with the exported chassis', () => {
  const data = readFileSync('public/models/studies.glb');
  const glb: Glb = JSON.parse(data.toString('utf8', 20, 20 + data.readUInt32LE(12)));
  const parts = assets.studies.nodes;
  expect(glb.nodes.map(n => n.name).sort()).toEqual(parts.map(p => p.node).sort());
  for (const { node, id } of parts) {
    const root = glb.nodes.find(n => n.name === node)!;
    // Projection uses raw mesh coordinates, so no root transform may move the part.
    for (const key of ['translation', 'rotation', 'scale', 'matrix']) expect(root).not.toHaveProperty(key);
    const bounds = glb.meshes[root.mesh]!.primitives.map(p => glb.accessors[p.attributes.POSITION]!);
    for (const [axis, halfSpan] of [[0, 165], [2, 115]] as const) {
      const min = Math.min(...bounds.map(a => a.min[axis]!)) * 1000;
      const max = Math.max(...bounds.map(a => a.max[axis]!)) * 1000;
      expect(min).toBeGreaterThanOrEqual(-halfSpan - .01);
      expect(max).toBeLessThanOrEqual(halfSpan + .01);
      if (id === 'board') expect(max - min).toBeCloseTo(halfSpan * 2);
      const [x, y, w, h] = layout[id];
      const marker = (axis === 0 ? x + w/2 : y + h/2) - halfSpan;
      expect(marker, id).toBeGreaterThanOrEqual(min);
      expect(marker, id).toBeLessThanOrEqual(max);
    }
  }
});

it('keeps the sealed drive at the Toshiba MQ04ABF100 published dimensions', () => {
  const data = readFileSync('public/models/studies.glb');
  expect(data.length).toBeLessThanOrEqual(3 * 1024 * 1024);
  const glb: Glb = JSON.parse(data.toString('utf8', 20, 20 + data.readUInt32LE(12)));
  const drive = glb.nodes.find(n => n.name === 'study_hdd')!;
  const bounds = glb.meshes[drive.mesh]!.primitives
    .filter(p => glb.materials[p.material]!.name !== 'Bay sheet')
    .map(p => glb.accessors[p.attributes.POSITION]!);
  for (const [axis, expected] of [100, 7, 69.85].entries()) {
    const span = Math.max(...bounds.map(a => a.max[axis]!)) - Math.min(...bounds.map(a => a.min[axis]!));
    expect(span * 1000).toBeCloseTo(expected, 2);
  }
});

it('ships only the reconstructed internal textures within the triangle budget', () => {
  const data = readFileSync('public/models/studies.glb');
  const glb = JSON.parse(data.toString('utf8', 20, 20 + data.readUInt32LE(12)));
  expect(glb.images.map((image: { name: string }) => image.name).sort())
    .toEqual(['battery', 'disk-pcb', 'drive', 'mainboard', 'sodimm']);
  let triangles = 0;
  for (const mesh of glb.meshes) {
    for (const primitive of mesh.primitives) triangles += glb.accessors[primitive.indices].count / 3;
  }
  expect(triangles).toBeLessThanOrEqual(100000);
});
