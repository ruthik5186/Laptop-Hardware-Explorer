import { BoxGeometry, BufferGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial, TorusGeometry } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Chassis millimetres. Group repeated small features by finish and leave them
// out of the assembly orbit batches. All positions stay in the part's frame.
function details(node: Group) {
  const groups = new Map<string, BufferGeometry[]>();
  function put(name: string, shape: BufferGeometry) {
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name)!.push(shape);
  }
  function box(name: string, x: number, y: number, z: number, w: number, h: number, d: number, radius = 0) {
    const shape = radius ? new RoundedBoxGeometry(w,h,d,1,radius) : new BoxGeometry(w,h,d);
    // RoundedBoxGeometry is non-indexed. Normalise before merging.
    put(name, shape.translate(x,y,z));
  }
  function finish(name: string, color: number, metalness: number, roughness: number) {
    const parts = groups.get(name)!;
    const geometry = mergeGeometries(parts.map(g => g.index ? g.toNonIndexed() : g))!;
    geometry.scale(.001,.001,.001);
    const mesh = new Mesh(geometry, new MeshStandardMaterial({ color, metalness, roughness }));
    mesh.name = mesh.material.name = name;
    mesh.userData.inspectionOnly = true;
    node.add(mesh);
  }
  return { put, box, finish };
}

export function memoryDetails(node: Group) {
  const { box, finish } = details(node);
  for (const z of [43.02,80.25]) {
    // Rows of terminated passives above the label, clear of the edge plating.
    for (const x of [66,80,99,114]) {
      for (let i=0; i<5; i++) {
        const u = x+1.65*i;
        box('Tin ends',u,7.25,z-10,.86,.32,1.75);
        box('Chip ceramic',u,7.33,z-10,.89,.44,1.06,.08);
      }
    }
    for (const x of [60.8,127.2]) {
      box('Tin ends',x,7.16,z-4,1.3,.15,2.8);
    }
  }
  finish('Tin ends',0xcac4b2,.76,.32);
  finish('Chip ceramic',0x977951,.16,.54);
}

export function boardDetails(node: Group) {
  const { put, box, finish } = details(node);
  // Spring clips wrap the existing socket ends. Keep the slot open when
  // lifting the modules. Contact spacing illustrates the keyed banks.
  for (const z of [43,80]) {
    for (const side of [-1,1]) {
      const x = 94+side*37;
      box('Socket steel',x,6.63,z-12,2.15,.38,15,.15);
      box('Socket steel',x,7.1,z-6,2.1,1.1,2.15,.22);
      box('Socket steel',x-side*.8,7.69,z-6,3.4,.32,2.15,.13);
      box('Socket polymer',x,5.9,z-18,3.5,1.9,3,.34);
    }
    for (let i=0;i<96;i++) {
      if (i===44 || i===45) continue;
      box('Socket comb',60.75+i*.7,6.03,z+1.4,.32,.12,1.65);
    }
  }

  // Two dark unpopulated pad rows above the pale square in the portrait.
  for (const x of [31.4,38.3]) {
    box('Socket polymer',x,3.13,70,2.2,.23,22);
    for (let i=0;i<24;i++) {
      for (const side of [-1,1]) box('Socket steel',x+side*1.25,3.2,60+i*.86,.8,.17,.32);
    }
  }
  box('Pale pad',2.6,3.27,71.7,21.2,.54,26,.28);
  // Contact bridge between the drive sheet and the stepped PCB edge.
  box('Socket polymer',-56.7,5.35,68,4.6,4.7,68,.45);
  for (let i=0;i<5;i++) box('Bridge pads',-58.4,7.78,91.8-i*1.8,2.8,.28,.78);
  for (const [x,z] of [[-53.1,105],[-76.4,108.7],[-149.2,109.9]] as const) {
    box('Socket steel',x,6.9,z,10,1.3,7,.6);
    put('Socket steel',new TorusGeometry(2.14,.46,6,28).rotateX(Math.PI/2).translate(x,7.6,z));
    put('Socket polymer',new CylinderGeometry(1.7,1.7,.48,24).translate(x,7.69,z));
    for (const a of [0,Math.PI/2]) put('Socket steel',new BoxGeometry(2.3,.16,.36).rotateY(a).translate(x,7.95,z));
  }
  finish('Socket steel',0xc2c0b7,.81,.33);
  finish('Socket polymer',0x242225,.09,.58);
  finish('Bridge pads',0xdfb87f,.75,.28);
  finish('Socket comb',0xe2b371,.72,.31);
  finish('Pale pad',0xb1bab9,.23,.7);
}
