import { CanvasTexture, CatmullRomCurve3, Float32BufferAttribute, Mesh, MeshStandardMaterial, SRGBColorSpace, TubeGeometry, Vector3 } from 'three';

// Chassis metres, with the two socket centres and cable exits from overview.py.
// The jacket bends away from the socket, then settles against the board.
export function antennaLead(x: number) {
  const side = x < -.035 ? -1 : 1;
  const path = new CatmullRomCurve3([
    new Vector3(x, .00642, .054),
    new Vector3(x, .00638, .056),
    new Vector3(x + side*.00064, .00593, .059),
    new Vector3(x + side*.00115, .00564, .065),
    new Vector3(x + side*.00028, .00589, .074),
    new Vector3(x, .006, .08),
  ]);
  return new TubeGeometry(path, 16, .00049, 10, false);
}

// Original educational artwork. No serials, device addresses or copied codes.
export function radioLabel(mesh: Mesh) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#e7e4da';
  ctx.fillRect(0,0,512,480);
  ctx.fillStyle = '#222b30';
  ctx.font = 'bold 51px sans-serif';
  ctx.fillText('8822CE', 30, 72);
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('WLAN', 374, 68);
  ctx.fillRect(30, 95, 452, 5);
  ctx.font = '29px sans-serif';
  ctx.fillText('Dual band   802.11ac', 30, 151);
  ctx.fillText('2.4 GHz   /   5 GHz', 30, 201);
  ctx.fillText('Bluetooth', 30, 251);
  ctx.strokeStyle = '#273643';
  ctx.lineWidth = 9;
  for (const radius of [34, 64, 94]) {
    ctx.beginPath();
    ctx.arc(406, 305, radius, -2.32, -.82);
    ctx.stroke();
  }
  ctx.fillRect(400, 299, 12, 12);
  ctx.fillRect(30, 342, 452, 3);
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('ILLUSTRATIVE  LABEL', 30, 392);
  ctx.font = '23px sans-serif';
  ctx.fillText('Wireless network adapter', 30, 435);
  const p = mesh.geometry.getAttribute('position');
  const uv = new Float32Array(p.count*2);
  for (let i = 0; i < p.count; i++) {
    uv[i*2] = .5 + (p.getX(i)+.025)/.016;
    uv[i*2+1] = .5 - (p.getZ(i)-.044)/.015;
  }
  mesh.geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  const material = mesh.material as MeshStandardMaterial;
  material.map = new CanvasTexture(canvas);
  material.map.colorSpace = SRGBColorSpace;
  material.color.set(0xffffff);
}
