import { Matrix4, type BufferGeometry, type Camera } from 'three';

// Single-sample rasterization tests the centre of each pixel. Equal finite
// gap numbers mean the complete interval lies between two sample columns
// (or rows). Leave a guard band for vertex precision and rasterizer snapping.
function gap(value: number, radius: number) {
  const n = Math.floor(value + .5);
  return Math.abs(value - n) < radius ? n : NaN;
}

export function softwareRasterizer(gl: WebGLRenderingContext | WebGL2RenderingContext) {
  if (gl.getContextAttributes()?.antialias !== false || gl.getParameter(gl.SUBPIXEL_BITS) < 4) return false;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  return !!ext && /swiftshader|llvmpipe/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
}

// The 32 reusable face lists stay intact. Only the small trailing scratch
// ranges are streamed to software WebGL. Hardware never allocates these.
export const scratchSlots = 3;
export function sampleFilter(geometry: BufferGeometry, capacity: number) {
  const index = geometry.index!;
  const storage = index.array;
  const p = geometry.getAttribute('position');
  const xs = new Float32Array(p.count), ys = new Float32Array(p.count);
  const sum = new Float32Array(p.count), diff = new Float32Array(p.count);
  const matrix = new Matrix4();
  let slot = 0;
  return (camera: Camera, lift: number, width: number, height: number) => {
    const { start, count } = geometry.drawRange;
    if (!count || width > 512 || height > 512) return;
    const m = matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i) + lift, z = p.getZ(i);
      const w = m[3]*x + m[7]*y + m[11]*z + m[15];
      if (w <= .02) {
        xs[i] = ys[i] = sum[i] = diff[i] = NaN;
        continue;
      }
      const u = (1 + (m[0]*x + m[4]*y + m[8]*z + m[12])/w)*width*.5;
      const v = (1 + (m[1]*x + m[5]*y + m[9]*z + m[13])/w)*height*.5;
      xs[i] = gap(u, .43);
      ys[i] = gap(v, .43);
      // Pixel centres also lie on integer u+v and u-v diagonals.
      // Shift them by half a pixel and double the per-axis guard.
      sum[i] = gap(u+v+.5, .36);
      diff[i] = gap(u-v+.5, .36);
    }
    const offset = storage.length - (slot+1)*capacity;
    slot = (slot+1) % scratchSlots;
    let end = offset;
    for (let i = start; i < start+count; i+=3) {
      const a = storage[i]!, b = storage[i+1]!, c = storage[i+2]!;
      if ((xs[a] === xs[b] && xs[a] === xs[c]) ||
          (ys[a] === ys[b] && ys[a] === ys[c]) ||
          (sum[a] === sum[b] && sum[a] === sum[c]) ||
          (diff[a] === diff[b] && diff[a] === diff[c])) continue;
      storage[end++] = a;
      storage[end++] = b;
      storage[end++] = c;
    }
    geometry.setDrawRange(offset, end-offset);
    if (end > offset) {
      index.addUpdateRange(offset, end-offset);
      index.needsUpdate = true;
    }
  };
}
