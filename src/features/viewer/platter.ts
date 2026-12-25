import { Float32BufferAttribute, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, Vector3 } from 'three';

// A circumferential finish gives the platter a directional studio reflection.
// Use the exported disc centre so the highlight survives recentering and lift.
export function finishPlatter(mesh: Mesh) {
  const geometry = mesh.geometry;
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  geometry.computeBoundingBox();
  const center = geometry.boundingBox!.getCenter(new Vector3());
  const tangent = new Float32Array(position.count * 4);
  for (let i = 0; i < position.count; i++) {
    const dx = position.getX(i) - center.x;
    const dz = position.getZ(i) - center.z;
    const radius = Math.hypot(dx, dz);
    tangent.set(radius > 1e-8 ? [-dz / radius, 0, dx / radius, 1] : [1, 0, 0, 1], i*4);
    // On the rim use the facet normal for an orthogonal tangent.
    if (Math.abs(normal.getY(i)) < .01) {
      tangent[i*4] = -normal.getZ(i);
      tangent[i*4+2] = normal.getX(i);
    }
  }
  geometry.setAttribute('tangent', new Float32BufferAttribute(tangent, 4));
  const original = mesh.material as MeshStandardMaterial;
  mesh.material = new MeshPhysicalMaterial({
    name: original.name, color: original.color, side: original.side,
    metalness: original.metalness, roughness: original.roughness, anisotropy: .84,
  });
}
