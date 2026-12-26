import { BufferGeometry, CanvasTexture, Float32BufferAttribute, LatheGeometry, Mesh, MeshStandardMaterial, SRGBColorSpace, Vector2 } from 'three';

// Chassis coordinates from place(cpu, ...) in the Blender source. Preserve
// the vacant centre and every populated site rather than filling the grid.
export function solderJoints(source: BufferGeometry) {
  const position = source.getAttribute('position');
  const normal = source.getAttribute('normal');
  const sites = new Map<number, [number, number]>();
  const xyz: number[] = [], normals: number[] = [], triangles: number[] = [];
  const remap = new Int32Array(position.count).fill(-1);
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    if (y <= .004001) {
      const col = Math.round((x-.103)/.00245), row = Math.round(z/.0021);
      sites.set(col*32+row, [.103+col*.00245, row*.0021]);
    } else {
      // The same material also contains the upper capacitor terminals.
      remap[i] = xyz.length/3;
      xyz.push(x, y, z);
      normals.push(normal.getX(i), normal.getY(i), normal.getZ(i));
    }
  }
  if (sites.size !== 144 || !source.index) return source;
  for (let i = 0; i < source.index.count; i++) {
    const id = remap[source.index.getX(i)]!;
    if (id >= 0) triangles.push(id);
  }
  // Flattened meniscus and narrow shoulder meeting the substrate.
  const profile = [[0,0],[.17,.012],[.32,.066],[.427,.175],[.46,.292],
    [.437,.406],[.37,.516],[.375,.576]] as const;
  const joint = new LatheGeometry(profile.map(([r,h]) => new Vector2(r*.001, h*.001)), 16);
  const p = joint.getAttribute('position'), n = joint.getAttribute('normal');
  for (const [x,z] of sites.values()) {
    const base = xyz.length/3;
    for (let i = 0; i < p.count; i++) {
      xyz.push(x+p.getX(i), .003424+p.getY(i), z+p.getZ(i));
      normals.push(n.getX(i), n.getY(i), n.getZ(i));
    }
    for (const index of joint.index!.array) triangles.push(base+index);
  }
  joint.dispose();
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(xyz, 3));
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3));
  geometry.setIndex(triangles);
  return geometry;
}

// Illustrative fan-out traces beneath a green solder mask. These UVs are
// confined to the unmapped processor substrate, in local millimetres.
export function finishSubstrate(mesh: Mesh) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(1024/34, 1024/34);
  ctx.translate(17,17);
  ctx.fillStyle = '#154d42';
  ctx.fillRect(-17,-17,34,34);
  for (let side = 0; side < 4; side++) {
    ctx.rotate(Math.PI/2);
    for (let i = -19; i <= 19; i++) {
      const x = i*.53, y = 10.5 + (i+20)%5*.48;
      ctx.strokeStyle = i%3 ? '#266651' : '#32725b';
      ctx.lineWidth = .095;
      ctx.beginPath();
      ctx.moveTo(x*.72, 4);
      ctx.lineTo(x*.72, 7);
      ctx.lineTo(x, 7 + Math.abs(x*.28));
      ctx.lineTo(x, y);
      ctx.stroke();
      for (const [radius, color] of [[.14, '#9a986b'], [.079, '#123830']] as const) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI*2);
        ctx.fill();
      }
    }
  }
  ctx.fillStyle = '#ddc581';
  ctx.beginPath();
  ctx.moveTo(-15.8,-13.4);
  ctx.lineTo(-14.3,-13.4);
  ctx.lineTo(-15.8,-11.9);
  ctx.fill();
  const p = mesh.geometry.getAttribute('position');
  const uv = new Float32Array(2*p.count);
  for (let i = 0; i < p.count; i++) {
    uv[i*2] = .5 + (p.getX(i)-.103)/.034;
    uv[i*2+1] = .5 - p.getZ(i)/.034;
  }
  mesh.geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  const material = mesh.material as MeshStandardMaterial;
  material.map = new CanvasTexture(canvas);
  material.map.colorSpace = SRGBColorSpace;
  material.color.set(0xffffff);
  material.roughness = .43;
}
