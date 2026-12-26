import { readFileSync } from 'node:fs';
import { BufferAttribute, BufferGeometry } from 'three';
import { expect, it } from 'vitest';
import { solderJoints } from '../src/features/viewer/processor';

it('rounds the exported processor contacts without changing the package height or upper terminals', () => {
  const data = readFileSync('public/models/studies.glb');
  const end = 20 + data.readUInt32LE(12);
  const glb = JSON.parse(data.toString('utf8', 20, end));
  const cpu = glb.nodes.find((node: { name: string }) => node.name === 'study_cpu');
  const metal = glb.meshes[cpu.mesh].primitives.find((p: { material: number }) =>
    glb.materials[p.material].name === 'Brushed edge');
  function attribute(id: number) {
    const a = glb.accessors[id], view = glb.bufferViews[a.bufferView];
    const start = data.byteOffset + end + 8 + (view.byteOffset ?? 0) + (a.byteOffset ?? 0);
    return a.type === 'SCALAR'
      ? new BufferAttribute(new Uint16Array(data.buffer, start, a.count), 1)
      : new BufferAttribute(new Float32Array(data.buffer, start, a.count*3), 3);
  }
  const source = new BufferGeometry();
  source.setAttribute('position', attribute(metal.attributes.POSITION));
  source.setAttribute('normal', attribute(metal.attributes.NORMAL));
  source.setIndex(attribute(metal.indices));
  const result = solderJoints(source);
  expect(result).not.toBe(source);
  const p = result.getAttribute('position');
  const original = source.getAttribute('position');
  const top = (attr: typeof p) => Array.from({length: attr.count}, (_, i) => i)
    .filter(i => attr.getY(i) > .004001)
    .map(i => [attr.getX(i), attr.getY(i), attr.getZ(i)]);
  expect(top(p)).toEqual(top(original));
  const sites = new Set<string>();
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) < .003425) sites.add([p.getX(i),p.getZ(i)].join());
  }
  expect(sites.size).toBe(144);
  result.computeBoundingBox();
  expect(result.boundingBox!.min.y).toBeCloseTo(.003424, 7);
  expect(42288 + (result.index!.count - source.index!.count)/3).toBeLessThan(100000);
});
