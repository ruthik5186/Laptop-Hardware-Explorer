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

function reliefMap(data: Uint8Array, width: number, height: number) {
  const map = new DataTexture(data, width, height);
  map.channel = 1;
  map.generateMipmaps = true;
  map.minFilter = LinearMipmapLinearFilter;
  map.magFilter = LinearFilter;
  map.needsUpdate = true;
  return map;
}

// Pressed coin-cell face. The roughness follows a circular tool path, with
// a shallow annular groove inside the crimp. Red drives relief, green gloss
// variation. Use a second UV set so the service photo stays registered.
export function cellFinish() {
  const size = 512;
  const data = new Uint8Array(size*size*4);
  let seed = 55;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x+.5-size/2)*24/size, dz = (y+.5-size/2)*24/size;
      const radius = Math.sqrt(dx*dx + dz*dz);
      const cut = Math.exp(-(((radius-7.78)/.085)**2));
      const line = Math.sin(48*radius + .24*Math.sin(9*radius));
      const noise = ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0)/4294967296 - .5;
      const i = (y*size+x)*4;
      data[i] = 145 + 7*line + 16*noise - 86*cut;
      data[i+1] = 174 + 20*line + 36*noise + 34*cut;
      data[i+3] = 255;
    }
  }
  return reliefMap(data, size, size);
}

export function finishCell(mesh: Mesh, map: DataTexture) {
  const p = mesh.geometry.getAttribute('position');
  const uv = new Float32Array(2*p.count);
  for (let i = 0; i < p.count; i++) {
    uv[2*i] = .5 + (p.getX(i)+.024)/.024;
    uv[2*i+1] = .5 + (p.getZ(i)-.094)/.024;
  }
  mesh.geometry.setAttribute('uv1', new Float32BufferAttribute(uv, 2));
  const material = mesh.material as MeshStandardMaterial;
  material.bumpMap = material.roughnessMap = map;
  material.bumpScale = .000055;
  material.roughness = material.name === 'Nickel crimp' ? .39 : .5;
}

// The plated tips slide into the socket along chassis Z. Give each lane
// a slightly different contact track, with a smoother burnished centre.
export function finishMemoryContacts(mesh: Mesh) {
  const width = 1024, height = 64;
  const data = new Uint8Array(width*height*4);
  let seed = 3250;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let x = 0; x < width; x++) {
    const grain = random() - .5;
    const scratch = random() < .065;
    for (let y = 0; y < height; y++) {
      const i = (width*y+x)*4;
      const contact = Math.exp(-(((y-35)/14)**2));
      const wear = scratch ? contact*38 : 0;
      data[i] = 125 + grain*33 + random()*15 - wear;
      data[i+1] = 180 + grain*38 + random()*16 - 82*contact + wear;
      data[i+3] = 255;
    }
  }
  const map = reliefMap(data, width, height);
  const p = mesh.geometry.getAttribute('position');
  const uv = new Float32Array(2*p.count);
  for (let i = 0; i < p.count; i++) {
    // Undo the 0.73 scale and the two row offsets in overview.py.
    const z = p.getZ(i)*1000;
    const row = z > 75 ? 28 : 79;
    uv[2*i] = .5 + (p.getX(i)*1000-94)/(96*.73);
    uv[2*i+1] = ((z-62)/.73 + row-53-16.65)/3.9;
  }
  mesh.geometry.setAttribute('uv1', new Float32BufferAttribute(uv, 2));
  const material = mesh.material as MeshStandardMaterial;
  material.bumpMap = material.roughnessMap = map;
  material.metalness = .84;
  material.roughness = .52;
  material.bumpScale = .000012;
  return map;
}

// Heat-sealed pouch film has shallow folds close to the seams, while the
// central printed area remains smooth. Work in the pack's local millimetres.
export function finishPackFilm(mesh: Mesh) {
  const width = 512, height = 320;
  const data = new Uint8Array(width*height*4);
  let seed = 4510;
  for (let x = 0; x < width; x++) {
    const u = (x+.5)/width;
    const phase = 46*u + 2*Math.sin(65*u);
    for (let y = 0; y < height; y++) {
      const v = (y+.5)/height;
      const edge = Math.min(v, 1-v);
      const ripples = Math.sin(phase + v*22) + .4*Math.sin(209*u - 27*v);
      const fold = ripples * Math.exp(-edge*18);
      const seal = Math.exp(-(((edge-.041)/.007)**2));
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const grain = seed/4294967296 - .5;
      const i = 4*(y*width+x);
      data[i] = 132 + 50*fold - 36*seal + 13*grain;
      data[i+1] = 176 + 23*fold - 39*seal + 30*grain;
      data[i+3] = 255;
    }
  }
  const p = mesh.geometry.getAttribute('position');
  const uv = new Float32Array(p.count*2);
  for (let i = 0; i < p.count; i++) {
    uv[i*2] = .5 + (p.getX(i)+.072)/.166;
    uv[i*2+1] = .5 + (p.getZ(i)+.030)/.108;
  }
  mesh.geometry.setAttribute('uv1', new Float32BufferAttribute(uv, 2));
  const material = mesh.material as MeshStandardMaterial;
  const map = reliefMap(data, width, height);
  material.bumpMap = material.roughnessMap = map;
  material.bumpScale = .00032;
  material.roughness = .62;
  return map;
}

// Moulded fan duct. A narrow burnished band follows the 23 mm intake.
// The portrait and label keep their original colour coordinates.
export function finishFanDuct(mesh: Mesh) {
  const width = 512, height = 416;
  const data = new Uint8Array(width*height*4);
  let seed = 5785;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = (x+.5)*88/width + 22 - 57.85;
      const dz = (y+.5)*72/height - 91 + 57.49;
      const edge = Math.sqrt(dx*dx+dz*dz) - 23;
      const band = Math.max(0, 1-Math.abs(edge-1.35)/.85);
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const grain = (seed/4294967296-.5)*(1-.7*band);
      const i = 4*(y*width+x);
      data[i] = 128 + 54*grain;
      data[i+1] = 198 + 41*grain - 54*band;
      data[i+3] = 255;
    }
  }
  const p = mesh.geometry.getAttribute('position');
  const uv = new Float32Array(p.count*2);
  for (let i = 0; i < p.count; i++) {
    uv[2*i] = (p.getX(i)-.022)/.088;
    uv[2*i+1] = (p.getZ(i)+.091)/.072;
  }
  mesh.geometry.setAttribute('uv1', new Float32BufferAttribute(uv, 2));
  const material = mesh.material as MeshStandardMaterial;
  const map = reliefMap(data, width, height);
  material.bumpMap = material.roughnessMap = map;
  material.bumpScale = .000048;
  material.roughness = .84;
  return map;
}
