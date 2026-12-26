import type { BufferGeometry } from 'three';

// Rectangles inset from the opaque bay sheet, USB shells and radio shield
// in overview.py. Chassis millimetres, [left, right, near, far, height].
// Each cover moves with its own assembly. None spans a removable neighbour.
type Cover = readonly [number, number, number, number, number];
export const covers: Record<string, readonly Cover[]> = {
  study_hdd: [[-158.3, -59.7, 35.7, 104.3, 8.12]],
  study_board: [
    [155.5, 163.5, 24.3, 37.7, 8.82],
    [155.5, 163.5, 48.3, 61.7, 8.82],
    [155.5, 163.5, 68.3, 77.7, 7.57],
  ],
  study_wifi: [[-35.5, -14.5, 36.5, 51.5, 6.9]],
};

// For each triangle, find the steepest lateral ray slope that still
// intersects one cover for all three vertices. A convex rectangle then
// covers the entire projected triangle. Preserve rims and coplanar faces.
export function coverLimits(geometry: BufferGeometry, roofs: readonly Cover[]) {
  const index = geometry.index!;
  const p = geometry.getAttribute('position');
  const limits = new Float64Array(index.count / 3);
  for (const [left, right, near, far, height] of roofs) {
    for (let i = 0; i < index.count; i += 3) {
      let slope = Infinity;
      for (let k = i; k < i+3; k++) {
        const v = index.getX(k);
        const x = p.getX(v)*1000, z = p.getZ(v)*1000;
        const depth = height - p.getY(v)*1000;
        const margin = Math.min(x-left, right-x, z-near, far-z);
        if (depth < .01 || margin <= 0) {
          slope = 0;
          break;
        }
        slope = Math.min(slope, margin/depth);
      }
      limits[i/3] = Math.max(limits[i/3]!, slope);
    }
  }
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox!;
  const ceiling = Math.max(max.y, ...roofs.map(r => r[4]/1000));
  return {
    limits,
    // Bound every ray from the entire cached eye ellipsoid to the mesh.
    slope(x: number, y: number, z: number, radius: number) {
      const vertical = y - radius - ceiling;
      if (vertical <= 0) return Infinity;
      return (Math.max(x-min.x, max.x-x, z-min.z, max.z-z) + radius) / vertical;
    },
  };
}
