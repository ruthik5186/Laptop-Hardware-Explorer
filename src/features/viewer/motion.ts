import { DynamicDrawUsage, Vector3, BufferAttribute, BufferGeometry, Group, Mesh, MeshStandardMaterial } from 'three';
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
  if (geometry.index && geometry.index.count > 768) batch.userData.filterFaces = faceFilter(geometry);
  // Original primitives retain selection and hit testing.
  batch.raycast = () => {};
  for (const mesh of sources) mesh.userData.batched = true;
  node.add(batch);
}

// Skip back-facing triangles before vertex shading on the motion-only copies.
// A perspective camera sees the positive half-space of each face plane.
// Keep grazing faces within one micrometre and preserve original index order.
export function faceFilter(geometry: BufferGeometry, radius = .009) {
  const index = geometry.index!;
  const source = index.array.slice();
  const positions = geometry.getAttribute('position');
  const planes = new Float32Array(source.length / 3 * 4);
  const a = new Vector3(), b = new Vector3(), c = new Vector3();
  for (let i = 0, j = 0; i < source.length; i += 3, j += 4) {
    a.fromBufferAttribute(positions, source[i]!);
    b.fromBufferAttribute(positions, source[i+1]!);
    c.fromBufferAttribute(positions, source[i+2]!);
    const normal = b.sub(a).cross(c.sub(a)).normalize();
    normal.toArray(planes, j);
    planes[j+3] = normal.dot(a) - 1e-6;
  }
  index.setUsage(DynamicDrawUsage);
  // A unit normal can change its signed distance by at most the camera
  // displacement. Keep every face potentially visible inside this sphere.
  // Hardware still culls the exact back faces. Reuse the index buffer until
  // the eye leaves the sphere, including across azimuth changes near a pole.
  const center = new Vector3();
  let complete = true;
  return (x: number, y: number, z: number, twoSided: boolean) => {
    if (twoSided && complete) return;
    if (!twoSided) {
      const dx = x-center.x, dy = y-center.y, dz = z-center.z;
      if (!complete && dx*dx + dy*dy + dz*dz <= radius*radius) return;
      if (x*x + z*z <= radius*radius) center.set(0, y, 0);
      else center.set(x, y, z);
      x = center.x;
      z = center.z;
    }
    let count = 0;
    let changed = twoSided;
    if (twoSided) {
      index.array.set(source);
      count = source.length;
    } else {
      for (let i = 0, j = 0; i < source.length; i += 3, j += 4) {
        if (x*planes[j]! + y*planes[j+1]! + z*planes[j+2]! < planes[j+3]! - radius) continue;
        if (!changed && (index.array[count] !== source[i] || index.array[count+1] !== source[i+1] ||
            index.array[count+2] !== source[i+2])) changed = true;
        index.array[count++] = source[i]!;
        index.array[count++] = source[i+1]!;
        index.array[count++] = source[i+2]!;
      }
    }
    complete = count === source.length;
    geometry.setDrawRange(0, count);
    if (changed && count) {
      index.clearUpdateRanges();
      index.addUpdateRange(0, count);
      index.needsUpdate = true;
    }
  };
}

// The opaque drive gasket spans 100 × 69.85 mm. At 6 mm above the
// chassis a rectangle inset by 1 mm avoids its bevel. A convex box is
// occluded only if all eight corners project strictly inside this section.
export function behindDriveLid(bounds: import('three').Box3, eye: Vector3, lift: number) {
  const height = eye.y - lift;
  if (height <= .008 || bounds.max.y >= .006) return false;
  for (let i = 0; i < 2; i++) {
    const y = i ? bounds.min.y : bounds.max.y;
    const t = (.006-y) / (height-y);
    if (bounds.min.x*(1-t) + eye.x*t <= -.158 ||
        bounds.max.x*(1-t) + eye.x*t >= -.060 ||
        bounds.min.z*(1-t) + eye.z*t <= .0361 ||
        bounds.max.z*(1-t) + eye.z*t >= .1039) return false;
  }
  return true;
}
