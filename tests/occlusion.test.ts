import { readFileSync } from 'node:fs';
import { BufferAttribute, BufferGeometry, Mesh, Raycaster, Vector3 } from 'three';
import { expect, it } from 'vitest';
import { faceFilter } from '../src/features/viewer/motion';
import { covers, coverLimits } from '../src/features/viewer/occlusion';

// Check the actual exported triangles so a change to the Blender dimensions
// cannot silently leave the occlusion rectangles over an opening.
function studyMesh(name: string, material: string) {
  const data = readFileSync('public/models/studies.glb');
  const end = 20 + data.readUInt32LE(12);
  const glb = JSON.parse(data.toString('utf8', 20, end));
  function attribute(id: number) {
    const a = glb.accessors[id];
    const v = glb.bufferViews[a.bufferView];
    const offset = data.byteOffset + end + 8 + (v.byteOffset ?? 0) + (a.byteOffset ?? 0);
    expect(v.byteStride).toBeUndefined();
    if (a.componentType === 5126) return new BufferAttribute(new Float32Array(data.buffer, offset, a.count*3), 3);
    expect(a.componentType).toBe(5123);
    return new BufferAttribute(new Uint16Array(data.buffer, offset, a.count), 1);
  }
  const node = glb.nodes.find((n: {name: string}) => n.name === name);
  const piece = glb.meshes[node.mesh].primitives.find((p: {material: number}) =>
    glb.materials[p.material].name === material);
  return new BufferGeometry().setIndex(attribute(piece.indices))
    .setAttribute('position', attribute(piece.attributes.POSITION));
}

it('places the motion occluders inside solid sections of the shipped GLB', () => {
  for (const [name, rectangles] of Object.entries(covers)) {
    const geometry = studyMesh(name, name === 'study_hdd' ? 'Bay sheet' : 'Aluminium');
    const mesh = new Mesh(geometry);
    for (const [left, right, near, far, y] of rectangles) {
      for (const x of [left, (left+right)/2, right]) {
        for (const z of [near, (near+far)/2, far]) {
          const ray = new Raycaster(new Vector3(x/1000, .02, z/1000), new Vector3(0,-1,0));
          const hit = ray.intersectObject(mesh)[0];
          expect(hit?.point.y, name).toBeGreaterThan(y/1000);
        }
      }
    }
  }
});


it('removes hidden drive fasteners throughout the orbit and restores them below', () => {
  const original = studyMesh('study_hdd', 'Cover gasket');
  const filtered = original.clone();
  const before = faceFilter(original);
  const after = faceFilter(filtered, .009, coverLimits(filtered, covers.study_hdd!));
  for (let i = 0; i < 64; i++) {
    const x = .21*Math.cos(i*Math.PI/32), z = .21*Math.sin(i*Math.PI/32);
    before(x, .457, z, false);
    after(x, .457, z, false);
    expect(filtered.drawRange.count).toBeLessThan(original.drawRange.count);
  }
  before(0, -.49, 0, false);
  after(0, -.49, 0, false);
  expect(filtered.drawRange.count).toBe(original.drawRange.count);
});
