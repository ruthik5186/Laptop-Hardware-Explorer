import { BufferGeometry, CylinderGeometry, DataTexture, Float32BufferAttribute, Group, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshStandardMaterial, TorusGeometry } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Chassis X and Z, in mm. The two rows follow the pressed marks on
// the long rail and the short transverse strap in the service portrait.
export const clampMarks = [[84.34,12.69], [117.2,12.67], [98.03,-6.64], [104.19,-6.56]] as const;

export function addClampDetails(node: Group) {
  function add(name: string, geometry: BufferGeometry, color: number, roughness: number) {
    geometry.scale(.001,.001,.001);
    const mesh = new Mesh(geometry, new MeshStandardMaterial({ color, metalness: .82, roughness }));
    mesh.name = name;
    mesh.userData.inspectionOnly = true;
    node.add(mesh);
  }
  add('Cross strap', new RoundedBoxGeometry(14, .52, 4.1, 2, .22)
    .translate(98.4, 11.21, -6.65), 0xc7bfb1, .38);
  for (const [x,z] of clampMarks) {
    const top = z > 0 ? 10.975 : 11.47;
    add('Pressed rim', new TorusGeometry(1.08,.17,8,32).rotateX(Math.PI/2)
      .translate(x,top,z), 0xe1c5a1, .34);
    add('Pressed centre', new CylinderGeometry(.95,.99,.09,32)
      .translate(x,top+.015,z), 0x81553a, .51);
  }

  // Elliptical rings taper from the exported 8 mm pipe to the pinched tip.
  // Begin just inside the cut face to cover the slightly angled end.
  const rings = [
    [78.7,2.34,3.98,1.67], [77.2,2.4,3.87,1.62],
    [75.5,2.5,2.9,1.31], [74.5,2.57,1.6,.87],
    [73,2.64,1.32,.74], [72.6,2.64,.96,.51], [72.4,2.64,0,0],
  ] as const;
  const points: number[] = [], indices: number[] = [];
  const steps = 32;
  rings.forEach(([x,z,width,height], row) => {
    for (let i=0; i<steps; i++) {
      const a = 2*Math.PI*i/steps;
      points.push(x,12.675+height*Math.cos(a),z+width*Math.sin(a));
      if (!row) continue;
      const j = row*steps+i, k = row*steps+(i+1)%steps;
      indices.push(j-steps,j,k-steps);
      if (row < rings.length-1) indices.push(k-steps,j,k);
    }
  });
  const tip = new BufferGeometry();
  tip.setAttribute('position', new Float32BufferAttribute(points,3));
  tip.setIndex(indices);
  tip.computeVertexNormals();
  add('Pinched copper tip',tip,0xe5934f,.42);
}

// Vary the warm colour of the contact plate independently of the brushed
// relief on UV1. The private photo can still replace this base colour.
export function copperPatina(mesh: Mesh) {
  const size = 256;
  let seed = 4955;
  const random = () => ((seed = (Math.imul(seed,1664525)+1013904223) >>> 0) / 4294967296);
  const data = new Uint8Array(size*size*4);
  const field = new Float32Array(size*size);
  for (let n=0; n<850; n++) {
    const cx = random()*size, cy = random()*size;
    const radius = 1 + 11*random()**3;
    const amount = (.17 + random()*.43)/Math.sqrt(radius);
    for (let y=Math.max(0,Math.floor(cy-radius)); y<Math.min(size,cy+radius); y++) {
      for (let x=Math.max(0,Math.floor(cx-radius)); x<Math.min(size,cx+radius); x++) {
        const falloff = 1-((x-cx)**2+(y-cy)**2)/(radius*radius);
        if (falloff>0) field[y*size+x]! += amount*falloff;
      }
    }
  }
  for (let i=0; i<field.length; i++) {
    const stain = Math.min(.65,field[i]!+random()*.055);
    data[4*i] = 255*(1-stain);
    data[4*i+1] = 250*(1-1.3*stain);
    data[4*i+2] = 231*(1-1.2*stain);
    data[4*i+3] = 255;
  }
  const map = new DataTexture(data,size,size);
  map.generateMipmaps = true;
  map.minFilter = LinearMipmapLinearFilter;
  map.magFilter = LinearFilter;
  map.needsUpdate = true;
  const p = mesh.geometry.getAttribute('position');
  const uv = new Float32Array(p.count*2);
  for (let i=0; i<p.count; i++) {
    // Keep the drawn tube bright. The plate top is at 10.35 mm.
    if (p.getY(i) > .0105) continue;
    uv[2*i] = (p.getX(i)-.073)/.054;
    uv[2*i+1] = .5+p.getZ(i)/.030;
  }
  mesh.geometry.setAttribute('uv',new Float32BufferAttribute(uv,2));
  (mesh.material as MeshStandardMaterial).map = map;
  return map;
}
