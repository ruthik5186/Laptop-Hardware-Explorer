import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { assets, layout } from '../src/features/viewer/parts';

type Glb = {
  nodes: { name: string; mesh: number }[];
  meshes: { primitives: { attributes: { POSITION: number } }[] }[];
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
