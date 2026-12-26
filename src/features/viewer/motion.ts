import { sampleFilter, scratchSlots } from './samples';
import { covers, coverLimits } from './occlusion';
import { DynamicDrawUsage, Vector3, BufferAttribute, BufferGeometry, Group, Mesh, MeshStandardMaterial } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// The GLB stores each material as a separate mesh in chassis coordinates.
// Combine solid colours within one selectable part, keeping UV maps, masks
// and the removable drive cover on their original meshes.
export function batchSolids(node: Group, details: readonly string[] = [], coverOnly = false, software = false) {
  const sources = node.children.filter((child): child is Mesh<BufferGeometry, MeshStandardMaterial> =>
    child instanceof Mesh && child.material instanceof MeshStandardMaterial &&
    !child.userData.inspectionOnly && (!coverOnly || child.material.name.startsWith('Cover')) &&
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
  // Motion uses a fixed local light and each triangle has a single solid
  // colour. Fold the light into RGB once. W scales the selection highlight.
  // Keep the original attributes for the projected-photo shader.
  const normals = geometry.getAttribute('normal');
  const colors = geometry.getAttribute('color');
  const lit = new Float32Array(normals.count * 4);
  for (let i = 0; i < normals.count; i++) {
    const shade = .60 + .38*(.3*normals.getX(i) + .9*normals.getY(i) + .3*normals.getZ(i));
    lit[i*4] = colors.getX(i)*shade;
    lit[i*4+1] = colors.getY(i)*shade;
    lit[i*4+2] = colors.getZ(i)*shade;
    lit[i*4+3] = shade;
  }
  geometry.setAttribute('lit', new BufferAttribute(lit, 4));
  const material = new MeshStandardMaterial({ vertexColors: true, side: sources[0]!.material.side });
  // Keep the same projection and cutaway rules as the original cover.
  if (coverOnly) material.name = 'Cover assembly';
  const batch = new Mesh(geometry, material);
  batch.visible = false;
  batch.userData.motionBatch = true;
  if (geometry.index && geometry.index.count > 768) {
    const roofs = covers[node.name];
    const capacity = geometry.index.count;
    const compact = software && capacity >= 2700;
    batch.userData.filterFaces = faceFilter(geometry, .009, roofs && coverLimits(geometry, roofs), compact);
    if (compact) batch.userData.filterSamples = sampleFilter(geometry, capacity);
  }
  for (const mesh of sources) mesh.userData.batched = true;
  node.add(batch);
}

// Skip back-facing triangles before vertex shading on the motion-only copies.
// A perspective camera sees the positive half-space of each face plane.
// Keep grazing faces within one micrometre and preserve original index order.
export const maxOrbit = 2;
const slots = 32;
const step = 2*Math.PI / slots;
const chord = 2*Math.sin(step/4);

export function faceFilter(geometry: BufferGeometry, radius = .009, cover?: ReturnType<typeof coverLimits>, compact = false) {
  const verticalSq = radius * radius;
  const source = geometry.index!.array;
  // Keep the full mesh in range zero for two-sided rendering. Rotate writes
  // through disjoint ranges so a return visit only changes the draw offset.
  const ranges = slots + 1 + (compact ? scratchSlots : 0);
  const storage = source instanceof Uint32Array
    ? new Uint32Array(source.length * ranges)
    : new Uint16Array(source.length * ranges);
  storage.set(source);
  const index = new BufferAttribute(storage, 1);
  geometry.setIndex(index);
  geometry.setDrawRange(0, source.length);
  const positions = geometry.getAttribute('position');
  const planes = new Float32Array(source.length / 3 * 4);
  const horizontalSq = new Float32Array(source.length / 3);
  const a = new Vector3(), b = new Vector3(), c = new Vector3();
  for (let i = 0, j = 0; i < source.length; i += 3, j += 4) {
    a.fromBufferAttribute(positions, source[i]!);
    b.fromBufferAttribute(positions, source[i+1]!);
    c.fromBufferAttribute(positions, source[i+2]!);
    const normal = b.sub(a).cross(c.sub(a)).normalize();
    normal.toArray(planes, j);
    horizontalSq[i/3] = normal.x*normal.x + normal.z*normal.z;
    planes[j+3] = normal.dot(a) - 1e-6;
  }
  index.setUsage(DynamicDrawUsage);
  // Keep the vertical tolerance small even when the horizontal chord
  // grows. A wider orbit must not bring the entire underside into the draw.
  const regions = Array.from({ length: slots }, (_, i) => ({
    center: new Vector3(), limit: 0, verticalScale: 1, start: (i+1)*source.length, count: -1,
  }));

  let next = 0;
  return (x: number, y: number, z: number, twoSided: boolean) => {
    if (twoSided) {
      geometry.setDrawRange(0, source.length);
      return;
    }
    for (const region of regions) {
      if (region.count < 0) break;
      const dx = x-region.center.x, dy = y-region.center.y, dz = z-region.center.z;
      if (dx*dx + dz*dz + dy*dy*region.verticalScale <= region.limit) {
        geometry.setDrawRange(region.start, region.count);
        return;
      }
    }
    const region = regions[next]!;
    next = (next+1) % slots;
    // Snap across the entire camera range. Beyond the controls' maximum
    // distance use the unsnapped local cache for arbitrary external eyes.
    const orbit = Math.hypot(x, z);
    let allowance = radius;
    if (orbit <= radius) x = z = 0;
    else if (orbit <= maxOrbit + 1e-7) {
      const angle = Math.round(Math.atan2(z, x)/step)*step;
      x = orbit*Math.cos(angle);
      z = orbit*Math.sin(angle);
      allowance = Math.max(radius, orbit*chord + 1e-7);
    }
    region.limit = allowance*allowance;
    region.verticalScale = region.limit / verticalSq;
    region.center.set(x, y, z);
    const slope = cover?.slope(x, y, z, allowance) ?? Infinity;
    let end = region.start;
    for (let i = 0, j = 0; i < source.length; i += 3, j += 4) {
      // The ellipsoid scales only the two horizontal axes. Squared support
      // avoids square roots and tightens the bound on nearly level faces.
      const distance = x*planes[j]! + y*planes[j+1]! + z*planes[j+2]! - planes[j+3]!;
      if (distance < 0 && distance*distance > horizontalSq[i/3]! * region.limit +
          planes[j+1]! * planes[j+1]! * verticalSq) continue;
      if (cover && cover.limits[i/3]! > slope) continue;
      storage[end++] = source[i]!;
      storage[end++] = source[i+1]!;
      storage[end++] = source[i+2]!;
    }
    region.count = end-region.start;
    geometry.setDrawRange(region.start, region.count);
    if (region.count) {
      index.addUpdateRange(region.start, region.count);
      index.needsUpdate = true;
    }
  };
}

// Fill the initial ring before Three uploads the index array. This is
// only useful for orbits whose sectors fit in the bounded cache.
export function prepareOrbit(filter: ReturnType<typeof faceFilter>, eye: Vector3, lift: number) {
  const orbit = Math.hypot(eye.x, eye.z);
  if (orbit > maxOrbit + 1e-7) return;
  for (let i = 0; i < slots; i++) {
    filter(orbit*Math.cos(i*step), eye.y-lift, orbit*Math.sin(i*step), false);
  }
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

// A wall-clock deadline alone cannot tell a blocked compositor from an
// idle camera. Wait for the first repaint opportunity after the deadline,
// then let every input handler in that frame run before changing resolution.
export function onMotionEnd(restore: () => void) {
  let deadline = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let frame: number | undefined;

  function cancel() {
    clearTimeout(timer);
    timer = undefined;
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
  }

  function finish() {
    timer = undefined;
    if (performance.now() >= deadline) restore();
    else check();
  }

  function check() {
    const remaining = deadline - performance.now();
    if (remaining > 0) {
      timer = setTimeout(check, Math.ceil(remaining));
      return;
    }
    timer = undefined;
    frame = requestAnimationFrame(() => {
      frame = undefined;
      timer = setTimeout(finish, 0);
    });
  }

  return {
    cancel,
    restart(delay: number) {
      deadline = performance.now() + delay;
      // Continuous input just moves the deadline. Keep one pending wakeup.
      if (timer === undefined && frame === undefined) timer = setTimeout(check, delay);
    },
  };
}
