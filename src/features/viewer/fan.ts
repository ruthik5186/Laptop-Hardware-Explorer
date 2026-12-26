import { BoxGeometry, CanvasTexture, CatmullRomCurve3, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial, SRGBColorSpace, TubeGeometry, Vector3 } from 'three';

// Chassis X, height, Z in mm. The portrait shows the harness following
// the straight side of the duct and turning towards the pale board plug.
export function addFanHarness(fan: Group) {
  function add(name: string, geometry: TubeGeometry | BoxGeometry, color: number) {
    const mesh = new Mesh(geometry, new MeshStandardMaterial({ color, roughness: .56 }));
    mesh.name = name;
    mesh.userData.inspectionOnly = true;
    fan.add(mesh);
  }
  function block(name: string, x: number, y: number, z: number, w: number, h: number, d: number, color: number) {
    add(name, new BoxGeometry(w/1000,h/1000,d/1000).translate(x/1000,y/1000,z/1000), color);
  }
  // Fan-side boot and two overhanging guides. Geometry stays in chassis
  // coordinates so isolation, picking and the portrait share the same fit.
  block('Cable boot', 21, 7.6, -79, 5, 3.8, 5, 0x302c2b);
  for (const z of [-68, -51]) {
    block('Cable guide', 20.25, 9.45, z, 4.5, .7, 2.2, 0xd8cdb7);
    block('Guide lip', 18.35, 8.25, z, .7, 2.7, 2.2, 0xd8cdb7);
  }
  const colors = [0xe4ded0, 0x242327, 0xb95328, 0xe3a525];
  colors.forEach((color, i) => {
    const s = i - 1.5;
    const path = new CatmullRomCurve3([
      new Vector3(20.4+s*.78, 7.9, -78),
      new Vector3(20.3+s*.78, 8, -68),
      new Vector3(20.2+s*.78, 7.8, -57),
      new Vector3(20.3+s*.78, 8, -51),
      new Vector3(18.2+s*.92, 9.4, -43),
      new Vector3(19.7+s*1.1, 12.15, -38),
      new Vector3(23.3+s*1.15, 12.22, -32),
      new Vector3(23.5+s*1.1, 12.2, -24),
      new Vector3(23+s*1.2, 12.2, -19),
      new Vector3(22.5+s*1.3, 10.7, -17),
      new Vector3(22.1+s*1.35, 6.55, -15),
    ].map(point => point.multiplyScalar(.001)));
    add('Insulated lead', new TubeGeometry(path, 40, .00035, 8, false), color);
    block('Contact window', 22.1+s*1.35, 8.08, -13.8, .78, .1, 1.55, 0x625441);
  });
  block('Fan plug', 22.1, 6.55, -13.1, 6.7, 3, 5, 0xd8ccb1);
  block('Locking ridge', 22.1, 8.3, -11.7, 4.4, .55, .85, 0xeee4d1);
}

// Original artwork on the raised 21 × 10 mm strip. No part or serial number.
export function fanLabel(mesh: Mesh) {
  const canvas = document.createElement('canvas');
  canvas.width = 504;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#e5e1d8';
  ctx.fillRect(0,0,504,240);
  ctx.fillStyle = '#29272b';
  ctx.save();
  ctx.translate(106,120);
  for (let i = 0; i < 7; i++) {
    ctx.rotate(2*Math.PI/7);
    ctx.beginPath();
    ctx.moveTo(0,-20);
    ctx.bezierCurveTo(-24,-46,-15,-80,20,-76);
    ctx.lineTo(37,-60);
    ctx.quadraticCurveTo(7,-50,11,-18);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0,0,17,0,2*Math.PI);
  ctx.fill();
  ctx.restore();
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText('DC FAN', 210, 95);
  ctx.fillRect(210, 113, 266, 4);
  ctx.font = '25px sans-serif';
  ctx.fillText('BRUSHLESS', 210, 156);
  ctx.font = '18px sans-serif';
  ctx.fillText('ILLUSTRATIVE LABEL', 210, 194);
  const p = mesh.geometry.getAttribute('position');
  const uv = new Float32Array(p.count*2);
  for (let i = 0; i < p.count; i++) {
    uv[i*2] = .5 + (p.getX(i)-.09437)/.021;
    uv[i*2+1] = .5 - (p.getZ(i)+.04884)/.010;
  }
  mesh.geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  const material = mesh.material as MeshStandardMaterial;
  material.map = new CanvasTexture(canvas);
  material.map.colorSpace = SRGBColorSpace;
  material.color.set(0xffffff);
  material.metalness = 0;
  material.roughness = .76;
}
