import { DataTexture, Float32BufferAttribute, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshStandardMaterial, RepeatWrapping } from 'three';

// Red holds relief, green modulates roughness. Keep these linear material
// properties independent of the owner's photo and the original colour UVs.
export function machiningMap() {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  let seed = 41;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let y = 0; y < size; y++) {
    const grain = random();
    const scratch = random() < .035;
    const phase = random() * 2 * Math.PI;
    for (let x = 0; x < size; x++) {
      const i = 4 * (size*y+x);
      const wear = scratch ? .5 + .5*Math.cos(x*2*Math.PI/size + phase) : 0;
      const fleck = random();
      data[i] = 80 + 56*grain + 32*fleck - 55*wear;
      data[i+1] = 130 + 65*grain + 24*fleck + 34*wear;
      data[i+3] = 255;
    }
  }
  const map = new DataTexture(data, size, size);
  map.wrapS = map.wrapT = RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = LinearMipmapLinearFilter;
  map.magFilter = LinearFilter;
  map.channel = 1;
  map.needsUpdate = true;
  return map;
}

export function finishMetal(mesh: Mesh, map: DataTexture) {
  const material = mesh.material as MeshStandardMaterial;
  const position = mesh.geometry.getAttribute('position');
  const uv = new Float32Array(position.count * 2);
  // Oblique local projection carries the grain over the pipe's bends
  // and down the vertical fin faces without a seam at each triangle.
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    uv[2*i] = (x + .36*z) / .028;
    uv[2*i+1] = (z - .24*x + .8*y) / .014;
  }
  mesh.geometry.setAttribute('uv1', new Float32BufferAttribute(uv, 2));
  material.roughnessMap = material.bumpMap = map;
  material.roughness *= 1.45;
  material.bumpScale = .000018;
}
