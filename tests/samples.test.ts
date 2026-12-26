import { BoxGeometry, BufferGeometry, Float32BufferAttribute, Mesh, MeshStandardMaterial, OrthographicCamera, PerspectiveCamera } from 'three';
import { expect, it } from 'vitest';
import { projectionPoints, sampleFilter, softwareRasterizer, scratchSlots } from '../src/features/viewer/samples';
import { finishFanDuct, finishPackFilm } from '../src/features/viewer/finishes';

function fixture(points: number[]) {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
  const capacity = points.length/3;
  const input = Array.from({ length: capacity }, (_, i) => i);
  geometry.setIndex([...input, ...Array(capacity*scratchSlots).fill(0)]);
  geometry.setDrawRange(0, capacity);
  return { geometry, input, filter: sampleFilter(geometry, capacity) };
}

it('skips only empty sample intervals and keeps the source list through scratch reuse', () => {
  const camera = new OrthographicCamera(0, 10, 10, 0, .01, 10);
  const { geometry, input, filter } = fixture([
    1.8,1,-1, 2,4,-1, 2.2,1,-1, // between columns
    1,1.8,-1, 1,2.2,-1, 4,2,-1, // between rows
    1,1.4,-1, 4,4.5,-1, 1,1.6,-1, // between diagonals
    1,1,-1, 2,1,-1, 1.5,2,-1, // covers a sample
    3.46,1,-1, 3.48,4,-1, 3.49,2,-1, // in the guard band
  ]);
  for (let i = 0; i < 9; i++) {
    geometry.setDrawRange(0, input.length);
    filter(camera, 0, 10, 10);
    const { start, count } = geometry.drawRange;
    expect(Array.from(geometry.index!.array.slice(start, start+count))).toEqual(input.slice(9));
    expect(Array.from(geometry.index!.array.slice(0,input.length))).toEqual(input);
  }
});

it('preserves near-plane crossings, lifted faces and large drawing buffers', () => {
  const { geometry, filter } = fixture([1,2,-1, 1,2.2,-1, 5,2,-1]);
  filter(new OrthographicCamera(0,10,10,0,.01,10), .4, 10, 10);
  expect(geometry.drawRange.count).toBe(3);
  geometry.setDrawRange(0,3);
  filter(new OrthographicCamera(), 0, 640, 480);
  expect(geometry.drawRange).toEqual({ start: 0, count: 3 });
  geometry.getAttribute('position').setZ(0, .01);
  sampleFilter(geometry, 3)(new PerspectiveCamera(), 0, 100, 100);
  expect(geometry.drawRange.count).toBe(3);
});

it('requires a known single-sample software renderer', () => {
  const context = (renderer: string, antialias = false, bits = 4) => ({
    SUBPIXEL_BITS: 1,
    getContextAttributes: () => ({ antialias }),
    getExtension: () => ({ UNMASKED_RENDERER_WEBGL: 2 }),
    getParameter: (key: number) => key === 1 ? bits : renderer,
  } as unknown as WebGL2RenderingContext);
  expect(softwareRasterizer(context('ANGLE SwiftShader'))).toBe(true);
  expect(softwareRasterizer(context('llvmpipe',true))).toBe(false);
  expect(softwareRasterizer(context('SwiftShader',false,3))).toBe(false);
  expect(softwareRasterizer(context('Integrated graphics'))).toBe(false);
});

it('registers the film grain to the pack without changing the label coordinates', () => {
  const mesh = new Mesh(new BoxGeometry(.166,.002,.108).translate(-.072,.0073,-.03), new MeshStandardMaterial());
  const uv = mesh.geometry.getAttribute('uv');
  const map = finishPackFilm(mesh);
  expect(map.channel).toBe(1);
  expect(mesh.geometry.getAttribute('uv')).toBe(uv);
  expect(mesh.material.bumpMap).toBe(mesh.material.roughnessMap);
  const detail = mesh.geometry.getAttribute('uv1');
  for (const coord of detail.array) expect(Math.abs(coord-.5)).toBeCloseTo(.5,5);
  const green = (y: number) => map.image.data![(y*512+200)*4+1]!;
  expect(green(13)).toBeLessThan(green(160));
});

it('keeps triangles containing sample centres on odd and rounded viewports', () => {
  // At 0.45 DPR Three sets a 286-wide viewport on a 285-wide buffer.
  // Check both grids, including tiny skewed triangles around each centre.
  for (const width of [285, 286, 229]) {
    const height = 215;
    const points: number[] = [];
    for (let x = .5; x < width; x++) {
      const y = .5 + Math.floor(x*37)%height;
      const dx = .02 + .001*x;
      const dy = .01 + .002*y;
      points.push(x-dx,y-dy,-1, x+dx,y-dy,-1, x,y+2*dy,-1);
    }
    const { geometry, filter, input } = fixture(points);
    filter(new OrthographicCamera(0,width,height,0,.01,10),0,width,height);
    expect(geometry.drawRange.count).toBe(input.length);
  }
});

it('shares exact positions while keeping split vertex indices and nearby surfaces', () => {
  const { geometry, filter } = fixture([
    1,1,-1, 2,1,-1, 1.5,2,-1,
    1,1,-1, 2,1,-1, 1.5,2,-1.000001,
  ]);
  expect([...projectionPoints(geometry).ids]).toEqual([0,1,2,0,1,3]);
  filter(new OrthographicCamera(0,10,10,0,.01,10),0,10,10);
  const { start, count } = geometry.drawRange;
  expect([...geometry.index!.array.slice(start,start+count)]).toEqual([0,1,2,3,4,5]);
});

it('centres the fan finish on the intake and preserves the photo channel', () => {
  const mesh = new Mesh(new BoxGeometry(.088,.008,.072).translate(.066,.007,-.055), new MeshStandardMaterial());
  const uv = mesh.geometry.getAttribute('uv');
  const map = finishFanDuct(mesh);
  expect(mesh.geometry.getAttribute('uv')).toBe(uv);
  expect(map.channel).toBe(1);
  for (const value of mesh.geometry.getAttribute('uv1').array) {
    expect(Math.abs(value-.5)).toBeCloseTo(.5,5);
  }
  const roughness = (radius: number) => {
    const x = Math.floor((57.85 + radius - 22)*512/88);
    const y = Math.floor((91 - 57.49)*416/72);
    return map.image.data![(y*512+x)*4+1]!;
  };
  expect(roughness(24.35)).toBeLessThan(roughness(28));
  expect(roughness(-24.35)).toBeLessThan(roughness(-28));
});
