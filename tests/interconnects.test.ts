import { Box3, Group, Mesh, Vector3 } from 'three';
import { it, expect } from 'vitest';
import { boardDetails, memoryDetails } from '../src/features/viewer/interconnects';
import { moduleWarp, crops } from '../src/features/viewer/serviceTextures';
import { projection, serviceCorners } from '../src/features/viewer/projection';

function pixel(m: number[], u: number, v: number) {
  const w = m[6]!*u+m[7]!*v+1;
  return [(m[0]!*u+m[1]!*v+m[2]!)*697/w, (m[3]!*u+m[4]!*v+m[5]!)*942/w];
}

it('rectifies the slanted DIMM independently from the chassis', () => {
  const [x,y,r,b] = crops.study_memory!;
  for (const [u,v,px,py] of [[0,0,441,174],[1,0,630,80],[1,1,665,160],[0,1,479,250]] as const) {
    const [a,c] = pixel(moduleWarp,u,v);
    expect(a).toBeCloseTo(px);
    expect(c).toBeCloseTo(py);
    expect(px>x && px<r && py>y && py<b).toBe(true);
  }
});

it('registers the board pad and drive bridge with the portrait', () => {
  const node = new Group();
  boardDetails(node);
  for (const [name,px,py] of [['Pale pad',522,475],['Bridge pads',568,640]] as const) {
    const mesh = node.getObjectByName(name) as Mesh;
    const center = new Box3().setFromObject(mesh).getCenter(new Vector3());
    const [x,y] = pixel(projection(serviceCorners)!, .5+center.x/.330, .5+center.z/.230);
    expect(Math.hypot(x!-px,y!-py)).toBeLessThan(2);
  }
});

it('keeps socket and RAM details in the chassis and outside motion batches', () => {
  const board = new Group(), ram = new Group();
  boardDetails(board);
  memoryDetails(ram);
  for (const mesh of [...board.children,...ram.children]) {
    expect(mesh.userData.inspectionOnly).toBe(true);
    const box = new Box3().setFromObject(mesh);
    expect(box.max.z).toBeLessThan(.115);
    expect(box.min.y).toBeGreaterThan(.00299);
  }
  const bounds = new Box3().setFromObject(ram);
  expect(bounds.min.y).toBeCloseTo(.00709,5);
  expect(bounds.max.y).toBeLessThan(.008);
});
