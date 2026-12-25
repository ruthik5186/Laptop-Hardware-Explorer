// Map normalized chassis coordinates (origin at top left) into an overhead photo.
// Return the row-major homography from a unit square to the selected quadrilateral.
export type Point = [number, number];
export const identity = [1, 0, 0, 0, 1, 0, 0, 0, 1];

export function projection(points: Point[]): number[] | null {
  if (points.length !== 4) return null;
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = points[i]!;
    const [bx, by] = points[(i+1)%4]!;
    const [cx, cy] = points[(i+2)%4]!;
    // Require a convex clockwise outline in screen coordinates.
    if ((bx-ax)*(cy-ay) - (by-ay)*(cx-ax) < .001) return null;
  }
  const [[x0,y0], [x1,y1], [x2,y2], [x3,y3]] = points as [Point, Point, Point, Point];
  const a = x1-x2, b = x3-x2, c = x0-x1+x2-x3;
  const d = y1-y2, e = y3-y2, f = y0-y1+y2-y3;
  const det = a*e - b*d;
  const g = (c*e-b*f)/det, h = (a*f-c*d)/det;
  return [x1-x0+g*x1, x3-x0+h*x3, x0, y1-y0+g*y1, y3-y0+h*y3, y0, g, h, 1];
}

// Portrait service photo as supplied, with the ports along the upper edge.
// Coordinates are normalized so the same crop works at different resolutions.
export const serviceCorners: Point[] = [
  [37/697, 920/942], [14/697, 56/942], [645/697, 12/942], [642/697, 925/942],
];
