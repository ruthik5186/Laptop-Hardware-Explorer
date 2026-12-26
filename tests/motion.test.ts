import { coverLimits, covers } from "../src/features/viewer/occlusion";
import { antennaLead } from '../src/features/viewer/radio';
import { cellFinish, finishCell, finishMemoryContacts, finishMetal, machiningMap } from '../src/features/viewer/finishes';
import { finishPlatter } from '../src/features/viewer/platter';
import { expect, it, vi } from 'vitest';
import { Box3, Vector3, BoxGeometry, CylinderGeometry, MeshPhysicalMaterial, Group, Mesh, MeshStandardMaterial, Texture } from 'three';
import { batchSolids, behindDriveLid, onMotionEnd, faceFilter, prepareOrbit } from '../src/features/viewer/motion';

it('batches the same faces with linear colours and keeps maps and fine details separate', () => {
  const group = new Group();
  const solid = (color: number) => new Mesh(new BoxGeometry(), new MeshStandardMaterial({ color }));
  const first = solid(0xb48031);
  const second = solid(0x192229);
  second.geometry.translate(1, 0, 0);
  const mapped = solid(0xffffff);
  mapped.material.map = new Texture();
  const pin = solid(0xcccccc);
  pin.material.name = 'Contacts';
  group.add(first, second, mapped, pin);
  batchSolids(group, ['Contacts']);
  expect(group.children).toHaveLength(5);
  expect(mapped.userData.batched).toBeUndefined();
  expect(pin.userData.batched).toBeUndefined();
  const batch = group.children[4] as Mesh;
  expect(batch.visible).toBe(false);
  expect(batch.userData.motionBatch).toBe(true);
  const combined = batch.geometry;
  let offset = 0;
  for (const source of [first, second]) {
    expect(source.userData.batched).toBe(true);
    const geometry = source.geometry;
    for (let i = 0; i < geometry.index!.count; i++) {
      const from = geometry.index!.getX(i);
      const to = combined.index!.getX(offset++);
      for (const name of ['position', 'normal']) {
        const a = geometry.getAttribute(name);
        const b = combined.getAttribute(name);
        expect([b.getX(to), b.getY(to), b.getZ(to)]).toEqual([a.getX(from), a.getY(from), a.getZ(from)]);
      }
      const color = combined.getAttribute('color');
      const lit = combined.getAttribute('lit');
      const n = geometry.getAttribute('normal');
      const shade = .6+.38*(.3*n.getX(from)+.9*n.getY(from)+.3*n.getZ(from));
      expect(lit.getW(to)).toBeCloseTo(shade, 6);
      for (let c = 0; c < 3; c++) {
        const highlight = .015;
        expect(lit.getComponent(to,c) + highlight*lit.getW(to))
          .toBeCloseTo((color.getComponent(to,c) + highlight)*shade, 6);
      }
      expect([color.getX(to), color.getY(to), color.getZ(to)])
        .toEqual(source.material.color.toArray().map(Math.fround));
    }
  }
  expect(combined.index!.count).toBe(offset);
});

it('filters only back-facing triangles and restores every index for transparency', () => {
  const geometry = new BoxGeometry(2, 2, 2);
  const index = geometry.index!;
  const original = Array.from(index.array);
  const filter = faceFilter(geometry);
  const visible = () => {
    const { start, count } = geometry.drawRange;
    return Array.from(geometry.index!.array.slice(start, start+count));
  };
  filter(0, 4, 0, false);
  expect(visible()).toEqual(original.slice(12, 18));
  filter(0, -4, 0, false);
  expect(visible()).toEqual(original.slice(18, 24));
  filter(1, 4, 0, false);
  expect(visible()).toEqual([...original.slice(0, 6), ...original.slice(12, 18)]);
  filter(4, 4, 4, false);
  expect(geometry.drawRange.count).toBe(18);
  filter(4, 4, 4, true);
  expect(visible()).toEqual(original);
});

it('keeps platter tangents perpendicular and the cutaway material identifiable', () => {
  const mesh = new Mesh(new CylinderGeometry(1, 1, .1, 48).translate(2, 0, -3),
    new MeshStandardMaterial({ name: 'Polished platter' }));
  finishPlatter(mesh);
  expect(mesh.material.name).toBe('Polished platter');
  expect(mesh.material).toBeInstanceOf(MeshPhysicalMaterial);
  const tangent = mesh.geometry.getAttribute('tangent');
  const normal = mesh.geometry.getAttribute('normal');
  for (let i = 0; i < tangent.count; i++) {
    expect(Math.hypot(tangent.getX(i), tangent.getZ(i))).toBeCloseTo(1, 5);
    expect(tangent.getX(i)*normal.getX(i) + tangent.getZ(i)*normal.getZ(i)).toBeCloseTo(0, 5);
  }
});

it('reuses a conservative set near the pole and refreshes it outside the camera region', () => {
  const box = new BoxGeometry(.01, .01, .01);
  const originalCount = box.index!.count;
  const filter = faceFilter(box);
  const index = box.index!;
  filter(.006, .5, 0, false);
  const version = index.version;
  const faces = Array.from(index.array.slice(box.drawRange.start, box.drawRange.start + box.drawRange.count));
  // At the opposite azimuth the previously hidden left face becomes visible.
  filter(-.006, .5, 0, false);
  expect(index.version).toBe(version);
  expect(faces).toContain(4);
  filter(-.4, .5, 0, false);
  expect(index.version).toBeGreaterThan(version);
  expect(box.drawRange.count).toBeLessThan(faces.length);
  filter(-.4, .5, 0, true);
  expect(box.drawRange).toEqual({ start: 0, count: originalCount });
  const afterReveal = index.version;
  filter(.006, .5, 0, false);
  expect(index.version).toBe(afterReveal);
  expect(box.drawRange.count).toBe(faces.length);
});

it('only skips drive geometry fully behind the closed lid', () => {
  const bounds = new Box3(new Vector3(-.15, .001, .04), new Vector3(-.065, .005, .10));
  const above = new Vector3(0, .5, 0);
  expect(behindDriveLid(bounds, above, 0)).toBe(true);
  expect(behindDriveLid(bounds, above, .495)).toBe(false);
  expect(behindDriveLid(bounds, new Vector3(0, -.5, 0), 0)).toBe(false);
  expect(behindDriveLid(bounds, new Vector3(2, .05, 0), 0)).toBe(false);
  bounds.max.y = .006;
  expect(behindDriveLid(bounds, above, 0)).toBe(false);
});

it('keeps every visible face after wrapping the orbit cache and reuses previous views', () => {
  const geometry = new BoxGeometry(2,2,2);
  const source = Array.from(geometry.index!.array);
  const filter = faceFilter(geometry);
  const index = geometry.index!;
  for (let i = 0; i < 40; i++) {
    const sign = i%2 ? 1 : -1;
    filter(sign*(3+i), 4, 0, false);
    const { start, count } = geometry.drawRange;
    const side = sign > 0 ? 0 : 6;
    expect(Array.from(index.array.slice(start, start+count)))
      .toEqual([...source.slice(side, side+6), ...source.slice(12, 18)]);
  }
  const uploads = index.version;
  filter(-41, 4, 0, false);
  expect(index.version).toBe(uploads);
  filter(0,0,0,true);
  expect(geometry.drawRange).toEqual({start:0,count:source.length});
  expect(Array.from(index.array.slice(0,source.length))).toEqual(source);
});

it('keeps machining grain in a separate repeatable texture channel', () => {
  const map = machiningMap();
  const mesh = new Mesh(new BoxGeometry(), new MeshStandardMaterial({ roughness: .26 }));
  const uv = mesh.geometry.getAttribute('uv');
  finishMetal(mesh, map);
  expect(mesh.geometry.getAttribute('uv')).toBe(uv);
  expect(mesh.geometry.getAttribute('uv1').count).toBe(uv.count);
  expect(mesh.material.bumpMap).toBe(mesh.material.roughnessMap);
  expect(map.channel).toBe(1);
  expect(map.generateMipmaps).toBe(true);
  expect(map.image.data!.slice(0,1024)).toEqual(machiningMap().image.data!.slice(0,1024));
});

it('bounds index uploads during repeated top and tilted orbits', () => {
  for (const r of [.0245, .21, .32, .49, 1.5, 2]) {
    const mesh = new BoxGeometry(.08, .003, .05);
    const filter = faceFilter(mesh);
    const complete = mesh.index!.array.slice(0, 36);
    for (let i = 0; i < 1800; i++) {
      const x = r*Math.cos(.15*i), z = r*Math.sin(.15*i);
      filter(x, .46, z, false);
      const { start, count } = mesh.drawRange;
      const active = mesh.index!.array.subarray(start, start+count);
      // Each BoxGeometry face has four distinct vertices. A conservative
      // selection may include back faces but must retain every visible one.
      const facing = [x>.04, x<-.04, true, false, z>.025, z<-.025];
      for (let face = 0; face < 6; face++) {
        if (!facing[face]) continue;
        const offset = active.indexOf(complete[face*6]!);
        if (offset < 0) throw Error('Missing face at orbit step ' + i);
        for (let j = 0; j < 6; j++) {
          if (active[offset+j] !== complete[face*6+j]) throw Error('Incomplete face at orbit step ' + i);
        }
      }
    }
    expect(mesh.index!.version).toBeLessThanOrEqual(32);
  }
});

it('prepares a lifted assembly for the first tilted orbit without further uploads', () => {
  const mesh = new BoxGeometry(.08, .003, .05);
  const filter = faceFilter(mesh);
  prepareOrbit(filter, new Vector3(.21, .46, 0), .02);
  const uploads = mesh.index!.version;
  expect(uploads).toBeGreaterThan(0);
  for (let i = 0; i < 1800; i++) {
    filter(.21*Math.sin(.15*i), .44, .21*Math.cos(.15*i), false);
  }
  expect(mesh.index!.version).toBe(uploads);
});

it('keeps drive electronics, bay sheet and the decal out of the cover batch', () => {
  const group = new Group();
  const meshes = ['Cover steel', 'Cover gasket', 'Cover label', 'Bay sheet', 'PCB'].map(name => {
    const material = new MeshStandardMaterial();
    material.name = name;
    if (name === 'Cover label') material.map = new Texture();
    return new Mesh(new BoxGeometry(), material);
  });
  group.add(...meshes);
  batchSolids(group, [], true);
  expect(meshes.map(mesh => !!mesh.userData.batched)).toEqual([true, true, false, false, false]);
  expect((group.children[5] as Mesh<BoxGeometry, MeshStandardMaterial>).material.name).toBe('Cover assembly');
});

it('keeps both round antenna jackets anchored at their sockets and exits', () => {
  for (const x of [-.038, -.033]) {
    const lead = antennaLead(x);
    const path = lead.parameters.path;
    expect(path.getPoint(0).distanceTo(new Vector3(x, .00642, .054))).toBeLessThan(1e-7);
    expect(path.getPoint(1).distanceTo(new Vector3(x, .006, .08))).toBeLessThan(1e-7);
    expect(lead.index!.count/3).toBe(320);
    expect(lead.getAttribute('position').array.every(Number.isFinite)).toBe(true);
  }
});

it('keeps motion active when another input arrives after a blocked frame', () => {
  vi.useFakeTimers();
  vi.stubGlobal('requestAnimationFrame', (fn: () => void) => setTimeout(fn, 16));
  vi.stubGlobal('cancelAnimationFrame', clearTimeout);
  try {
    const restore = vi.fn();
    const end = onMotionEnd(restore);
    end.restart(650);
    vi.advanceTimersByTime(666);
    end.restart(650);
    vi.advanceTimersByTime(650);
    expect(restore).not.toHaveBeenCalled();
    vi.advanceTimersByTime(32);
    expect(restore).toHaveBeenCalledOnce();
    end.restart(650);
    vi.advanceTimersByTime(650);
    end.cancel();
    vi.runAllTimers();
    expect(restore).toHaveBeenCalledOnce();
    let repaint!: () => void;
    vi.stubGlobal('requestAnimationFrame', (fn: () => void) => { repaint = fn; return 1; });
    end.restart(650);
    vi.advanceTimersByTime(3500);
    expect(restore).toHaveBeenCalledOnce();
    repaint();
    // The orbit input callback runs later in the same frame.
    end.restart(650);
    vi.advanceTimersByTime(650);
    expect(restore).toHaveBeenCalledOnce();
    repaint();
    vi.runAllTimers();
    expect(restore).toHaveBeenCalledTimes(2);
  } finally {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});

it('culls roofed triangles only for a fully hidden view region', () => {
  const box = new BoxGeometry(.004, .002, .004);
  const cover = coverLimits(box, [[-5, 5, -5, 5, 3]]);
  const filter = faceFilter(box, .009, cover);
  filter(0, .49, 0, false);
  expect(box.drawRange.count).toBe(0);
  filter(.49, .05, 0, false);
  expect(box.drawRange.count).toBeGreaterThan(0);
  filter(0, -.49, 0, false);
  expect(box.drawRange.count).toBeGreaterThan(0);
  filter(0, .49, 0, true);
  expect(box.drawRange.count).toBe(36);
});

it('retains the drive rim and any triangle spanning two separate port roofs', () => {
  const rim = new BoxGeometry(.1, .002, .06985).translate(-.109, .006, .07);
  const lid = coverLimits(rim, covers.study_hdd!);
  expect(lid.limits.every(value => !value)).toBe(true);
  const bridge = new BoxGeometry(.002, .001, .024).translate(.159, .005, .043);
  const ports = coverLimits(bridge, covers.study_board!);
  // The eight side triangles cross the gap. Only the four end faces fit.
  expect(ports.limits.filter(value => value > 0)).toHaveLength(4);
});

it('centres the circular metal finish on the RTC face without changing colour UVs', () => {
  const map = cellFinish();
  const mesh = new Mesh(new CylinderGeometry(.00865, .00865, .00014, 48).translate(-.024,.00901,.094),
    new MeshStandardMaterial());
  const uv = mesh.geometry.getAttribute('uv');
  finishCell(mesh, map);
  expect(mesh.geometry.getAttribute('uv')).toBe(uv);
  expect(mesh.material.bumpMap).toBe(mesh.material.roughnessMap);
  expect(map.channel).toBe(1);
  const detail = mesh.geometry.getAttribute('uv1');
  expect(Math.hypot(detail.getX(0)-.5, detail.getY(0)-.5)).toBeCloseTo(.00865/.024, 5);
  const data = map.image.data!;
  const pixel = (x: number, y: number) => data[(y*512+x)*4]!;
  expect(pixel(421, 255)).toBeLessThan(pixel(400, 255)-40);
  expect(pixel(255, 421)).toBeLessThan(pixel(255, 400)-40);
});

it('registers contact wear along the insertion direction on both memory rows', () => {
  const mesh = new Mesh(new BoxGeometry(.065, .0001, .003), new MeshStandardMaterial());
  const position = mesh.geometry.getAttribute('position');
  for (let i = 0; i < 4; i++) {
    const row = i < 2 ? 28 : 79;
    position.setXYZ(i, .094, .0071, (62+.73*(53-row+(i%2 ? 20.55 : 16.65)))/1000);
  }
  const uv = mesh.geometry.getAttribute('uv');
  const map = finishMemoryContacts(mesh);
  expect(mesh.geometry.getAttribute('uv')).toBe(uv);
  const detail = mesh.geometry.getAttribute('uv1');
  for (let i = 0; i < 4; i++) {
    expect(detail.getX(i)).toBeCloseTo(.5, 5);
    expect(detail.getY(i)).toBeCloseTo(i%2, 5);
  }
  expect(map).toBe(mesh.material.roughnessMap);
  expect(map.channel).toBe(1);
  const pixels = map.image.data!;
  for (let x = 0; x < 1024; x++) {
    if (pixels[(35*1024+x)*4+1]! >= pixels[4*x+1]!) throw Error('Missing contact track');
  }
});
