import { BufferAttribute, BufferGeometry, Group, Mesh, MeshStandardMaterial } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// The GLB stores each material as a separate mesh in chassis coordinates.
// Combine solid colours within one selectable part, keeping UV maps, masks
// and the removable drive cover on their original meshes.
export function batchSolids(node: Group, details: readonly string[] = []) {
  const sources = node.children.filter((child): child is Mesh<BufferGeometry, MeshStandardMaterial> =>
    child instanceof Mesh && child.material instanceof MeshStandardMaterial &&
    !child.material.map && !details.includes(child.material.name));
  if (sources.length < 2) return;
  const pieces = sources.map(({ geometry, material }) => {
    const piece = new BufferGeometry();
    piece.setIndex(geometry.index);
    piece.setAttribute('position', geometry.getAttribute('position'));
    piece.setAttribute('normal', geometry.getAttribute('normal'));
    const count = geometry.getAttribute('position').count;
    const rgb = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) material.color.toArray(rgb, i*3);
    piece.setAttribute('color', new BufferAttribute(rgb, 3));
    return piece;
  });
  const geometry = mergeGeometries(pieces);
  if (!geometry) return;
  const material = new MeshStandardMaterial({ vertexColors: true, side: sources[0]!.material.side });
  const batch = new Mesh(geometry, material);
  batch.visible = false;
  batch.userData.motionBatch = true;
  // Original primitives retain selection and hit testing.
  batch.raycast = () => {};
  for (const mesh of sources) mesh.userData.batched = true;
  node.add(batch);
}
