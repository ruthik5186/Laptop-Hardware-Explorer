import { resourceCounters } from './IdleCheck';
import { boardDetails, memoryDetails } from './interconnects';
import { addClampDetails, copperPatina } from './cooler';
import { addFanHarness, fanLabel } from './fan';
import { softwareRasterizer } from './samples';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { finishFanDuct, cellFinish, finishCell, finishMemoryContacts, finishMetal, finishPackFilm, machiningMap } from './finishes';
import { finishSubstrate, solderJoints } from './processor';
import { antennaLead, radioLabel } from './radio';
import { finishPlatter } from './platter';
import { batchSolids, behindDriveLid, maxOrbit, onMotionEnd, prepareOrbit } from './motion';
import { frameCounters } from './OrbitTest';
import { crops, extractCrop, moduleWarp } from './serviceTextures';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls as Controls } from 'three/examples/jsm/controls/OrbitControls.js';
import { WebGLRenderer, FrontSide, Matrix3, Box3, EquirectangularReflectionMapping, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Spherical, SRGBColorSpace, Texture, Vector3, Vector4 } from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { closeups, assets, type Alignment, type Angle, type Selection, type View } from './parts';

type Props = {
  angle: Angle;
  alignment: Alignment;
  photo?: File;
  extract: boolean;
  opacity: number;
  photoFailed: () => void;
  view: View;
  selected: Selection;
  isolate: boolean;
  cutaway: boolean;
  select: (id: Selection) => void;
  spread: number;
  reset: number;
  fallback: () => void;
};

function release(scene: Group) {
  const textures = new Set<Texture>();
  scene.traverse(object => {
    if (!(object instanceof Mesh)) return;
    object.geometry.dispose();
    object.userData.preview?.dispose();
    for (const material of [object.userData.finish ?? object.material].flat()) {
      for (const value of Object.values(material)) {
        if (value instanceof Texture) textures.add(value);
      }
      material.dispose();
    }
  });
  for (const texture of textures) {
    texture.dispose();
    if (typeof ImageBitmap !== 'undefined' && texture.image instanceof ImageBitmap) texture.image.close();
  }
}

function modelUrl(file: string) {
  const embedded = import.meta.env.VITE_OFFLINE === 'true'
    ? (window as Window & { offlineModels?: Record<string, string> }).offlineModels
    : undefined;
  return embedded?.[file] ?? import.meta.env.BASE_URL + 'models/' + file;
}

async function modelBytes(file: string, signal: AbortSignal) {
  const url = modelUrl(file);
  if (import.meta.env.PROD && import.meta.env.VITE_OFFLINE !== 'true' && typeof DecompressionStream === 'function') {
    try {
      const packed = await fetch(url + '.gz.bin', { signal });
      if (packed.ok && packed.body) {
        const stream = packed.body.pipeThrough(new DecompressionStream('gzip'));
        return await new Response(stream).arrayBuffer();
      }
    } catch (error) {
      // Older deployments may lack the compressed copy. Never retry a cancelled view.
      if (signal.aborted) throw error;
    }
  }
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Model unavailable');
  return response.arrayBuffer();
}

// Canvas can restore its configured DPR on scroll while the orbit is still
// running. Watch the actual DPR as well as changes in the performance factor.
function MotionResolution() {
  const factor = useThree(state => state.performance.current);
  const initial = useThree(state => state.viewport.initialDpr);
  const current = useThree(state => state.viewport.dpr);
  const setDpr = useThree(state => state.setDpr);
  useLayoutEffect(() => {
    if (initial && current !== initial * factor) setDpr(initial * factor);
  }, [current, initial, factor, setDpr]);
  return null;
}

// During motion, avoid queuing another stale camera position if the GPU
// still has two outstanding draws. Poll once and retry on the next animation
// frame, keeping the most recent input and the existing rendering settings.
function MotionQueue({ prepare }: { prepare: (eye: Vector3) => void }) {
  const renderer = useThree(state => state.gl);
  const context = renderer.getContext() as WebGL2RenderingContext;
  const pending = useRef<WebGLSync[]>([]);
  useLayoutEffect(() => {
    const queue = pending.current;
    return () => {
      for (const fence of queue) context.deleteSync(fence);
      queue.length = 0;
    };
  }, [context]);
  useFrame(({ scene, camera, invalidate }) => {
    const queue = pending.current;
    if (queue.length === 2) {
      const oldest = queue[0]!;
      if (context.clientWaitSync(oldest, 0, 0) === context.TIMEOUT_EXPIRED) {
        invalidate();
        return;
      }
      context.deleteSync(oldest);
      queue.shift();
    }
    // Only touch the per-camera visibility lists for a submitted frame.
    prepare(camera.position);
    renderer.render(scene, camera);
    const fence = context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (fence) queue.push(fence);
  }, 1);
  return null;
}

function Studio() {
  const { scene, invalidate } = useThree();
  useEffect(() => {
    let active = true;
    const texture = new HDRLoader().load(modelUrl('studio.hdr'), map => {
      if (!active) return map.dispose();
      map.mapping = EquirectangularReflectionMapping;
      scene.environment = map;
      scene.environmentIntensity = .65;
      invalidate();
    });
    return () => {
      active = false;
      scene.environment = null;
      texture.dispose();
    };
  }, [scene, invalidate]);
  return null;
}

// GLB vertices share a chassis origin. Project before any lift or camera transform.
function Reference({ scene, extract, file, alignment, opacity, onError }: { extract: boolean; alignment: Alignment; scene: Group; file: File; opacity: number; onError: () => void }) {
  type Patch = { texture: Texture; transform: Matrix3; projection: Matrix3 };
  // Unbind the previous map in the layout phase, before passive cleanup
  // disposes it. Otherwise a pending draw can upload that texture again.
  const [loaded, setLoaded] = useState<{ file: File; extract: boolean; patches: Map<string, Patch> }>();
  const maps = loaded?.file === file && loaded.extract === extract ? loaded.patches : undefined;
  const fail = useRef(onError);
  fail.current = onError;
  useEffect(() => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    const patches = new Map<string, Patch>();

    image.onload = () => {
      if (image.width > 8192 || image.height > 8192) return fail.current();
      try {
        const regions = extract ? crops : { full: [0, 0, 697, 942] as const };
        for (const [name, [left, top, right, bottom]] of Object.entries(regions)) {
          const x = left / 697, y = top / 942;
          const w = (right-left) / 697, h = (bottom-top) / 942;
          const texture = new Texture(extract ? extractCrop(image, [x, y, w, h]) : image);
          texture.colorSpace = SRGBColorSpace;
          texture.needsUpdate = true;
          const transform = new Matrix3().set(1/w, 0, -x/w, 0, 1/h, -y/h, 0, 0, 1);
          patches.set(name, { texture, transform, projection: new Matrix3() });
        }
        setLoaded({ file, extract, patches });
      } catch {
        fail.current();
      }
    };
    image.onerror = () => fail.current();
    image.src = url;
    return () => {
      image.onload = image.onerror = null;
      URL.revokeObjectURL(url);
      for (const patch of patches.values()) patch.texture.dispose();
    };
  }, [file, extract]);
  const invalidate = useThree(state => state.invalidate);
  const strength = useRef({ value: opacity / 100 });
  useLayoutEffect(() => {
    // Compose chassis metres -> framed plan -> photo -> crop only when the
    // user changes alignment. Keep the homogeneous divide in the fragment.
    const scale = 100 / alignment.zoom;
    const plan = new Matrix3().set(
      scale / .330, 0, .5 - alignment.horizontal / alignment.zoom,
      0, scale / .230, .5 - alignment.vertical / alignment.zoom,
      0, 0, 1,
    );
    const warp = new Matrix3().fromArray(alignment.transform).transpose().multiply(plan);
    maps?.forEach((patch, name) => {
      const mapping = name === 'study_memory' ? new Matrix3().fromArray(moduleWarp).transpose() : warp;
      patch.projection.multiplyMatrices(patch.transform, mapping);
    });
    invalidate();
  }, [alignment, maps, invalidate]);
  useLayoutEffect(() => {
    strength.current.value = opacity / 100;
    invalidate();
  }, [opacity, invalidate]);

  useLayoutEffect(() => {
    if (!maps) return;
    // Register both shading paths, even when the file finishes decoding mid-orbit.
    type Surface = MeshStandardMaterial | MeshBasicMaterial;
    const materials = new Map<Surface, [Surface['onBeforeCompile'], Patch]>();
    scene.traverse(child => {
      if (!(child instanceof Mesh)) return;
      const finish: MeshStandardMaterial = child.userData.finish ?? child.material;
      const group = child.parent?.name;
      // The service image shows an exposed socket, a loose DIMM and a covered CPU.
      if (group === 'study_cpu') return;
      if (group === 'study_memory' && (!maps.has(group) || finish.name !== 'Samsung reconstruction')) return;
      if (group === 'study_board' && maps.has(group) && finish.name !== 'Blue laminate') return;
      if (group === 'study_hdd' && !finish.name.startsWith('Cover') && finish.name !== 'Bay sheet') return;
      const patch = maps.get('full') ?? maps.get(group ?? '');
      if (!patch) return;
      const preview: MeshBasicMaterial = child.userData.preview ??= previewMaterial(finish);
      for (const surface of [finish, preview]) materials.set(surface, [surface.onBeforeCompile, patch]);
    });
    for (const [material, [original, patch]] of materials) {
      material.onBeforeCompile = (shader, renderer) => {
        shader.uniforms.referencePhoto = { value: patch.texture };
        original.call(material, shader, renderer);
        shader.uniforms.modulePatch = { value: patch === maps.get('study_memory') };
        shader.uniforms.photoProjection = { value: patch.projection };
        shader.uniforms.useAlbedo = { value: maps.has('full') ? 0 : 1 };
        shader.uniforms.photoStrength = strength.current;
        // Interpolate homogeneous coordinates. Dividing before interpolation
        // would warp large triangles across the board and battery.
        shader.vertexShader = `varying vec4 photoCoord;
          uniform mat3 photoProjection;
          uniform bool modulePatch;
          varying float stripPosition;
        ` + shader.vertexShader.replace(
          '#include <begin_vertex>', `#include <begin_vertex>
          // Both DIMMs reuse the same UVs. The raised printed labels occupy
          // v = .30 to .69, safely outside the exposed laminate strip.
          vec2 source = modulePatch ? uv : position.xz;
          stripPosition = modulePatch ? uv.y : 0.0;
          vec3 mapped = photoProjection * vec3(source, 1.0);
          photoCoord = vec4(mapped.x, mapped.z - mapped.y, mapped.z, normal.y);`);
        shader.fragmentShader = `varying vec4 photoCoord;
          uniform sampler2D referencePhoto;
          varying float stripPosition;
          uniform float photoStrength, useAlbedo;
        ` + shader.fragmentShader.replace('#include <map_fragment>', `
          #include <map_fragment>
          vec2 uvPhoto = photoCoord.xy / max(photoCoord.z, 0.00001);
          vec4 sampleColor = texture2D(referencePhoto, uvPhoto);
          if (any(greaterThan(abs(uvPhoto - 0.5), vec2(0.5)))) sampleColor.a = 0.0;
          // Restrict the loose DIMM to the exposed upper laminate.
          sampleColor.a *= 1.0 - smoothstep(0.155, 0.19, stripPosition);
          float blend = smoothstep(0.25, 0.9, photoCoord.w) * sampleColor.a * photoStrength;
          diffuseColor.rgb = mix(diffuseColor.rgb, sampleColor.rgb, blend * useAlbedo);
        `).replace('#include <opaque_fragment>', `
          outgoingLight = mix(outgoingLight, sampleColor.rgb, blend * (1.0 - useAlbedo));
          #include <opaque_fragment>`);
      };
      material.needsUpdate = true;
    }
    scene.userData.prepareMotion = true;
    invalidate();
    return () => {
      for (const [material, [original]] of materials) {
        // Three caches the uniforms from onBeforeCompile per material. Drop
        // those bindings before switching from a full image to cropped maps
        // or loading another file. The geometry and base maps stay resident.
        material.dispose();
        material.onBeforeCompile = original;
        material.needsUpdate = true;
      }
      invalidate();
    };
  }, [scene, maps, invalidate]);
  return null;
}

// Reuse the same geometry and maps while the camera moves. The inexpensive
// vertex shading avoids sampling the HDR reflection map on every fragment.
function previewMaterial(finish: MeshStandardMaterial) {
  const preview = new MeshBasicMaterial({ map: finish.map, vertexColors: finish.vertexColors });
  preview.onBeforeCompile = shader => {
    if (finish.vertexColors) {
      shader.uniforms.highlight = { value: finish.emissive };
      // Each face has constant colour. Interpolating lit RGB therefore
      // yields the same result as shading the tinted face per fragment.
      shader.vertexShader = 'attribute vec4 lit; uniform vec3 highlight;\n' + shader.vertexShader.replace(
        '#include <color_vertex>', shader.uniforms.referencePhoto
          ? 'vColor = lit;'
          : 'vColor = vec4(lit.rgb + highlight * lit.a, 1.0);');
      if (shader.uniforms.referencePhoto) {
        shader.fragmentShader = 'uniform vec3 highlight;\n' + shader.fragmentShader.replace(
          '#include <color_fragment>', 'diffuseColor.rgb = diffuseColor.rgb * vColor.rgb + highlight * vColor.a;');
      }
      return;
    }
    shader.vertexShader = 'varying float shade;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', `#include <begin_vertex>
      shade = 0.60 + 0.38 * dot(normal, vec3(0.3, 0.9, 0.3));`);
    shader.fragmentShader = 'varying float shade;\n' + shader.fragmentShader.replace(
      '#include <opaque_fragment>', `outgoingLight *= shade;
      #include <opaque_fragment>`);
  };
  return preview;
}

// These material groups contain contacts, packages and fasteners below the
// resolution of the moving assembly. Keep all details when a part is isolated.
const fineDetails: Partial<Record<Selection, string[]>> = {
  cpu: ['Brushed edge', 'Contacts', 'Keys'],
  memory: ['Contacts'],
  fan: ['Brushed edge'],
  board: ['Contacts', 'Ceramic', 'Ferrite', 'Bezel', 'Brushed edge'],
  heatpipe: ['Aluminium', 'Bezel'],
  battery: ['Brushed edge', 'Insulation'],
};
// The underside shares aluminium with the actuator. Retain it in both modes.
const hiddenByLid = ['Polished platter', 'Graphite', 'Copper', 'Contacts', 'Bezel'];

function Model({ scene, view, selected, isolate, spread, select, photo, cutaway }: Props & { scene: Group }) {
  const invalidate = useThree(state => state.invalidate);
  const moving = useThree(state => state.performance.current < 1);
  useLayoutEffect(() => {
    scene.userData.prepareMotion = true;
  }, [scene, photo]);
  useFrame(({ camera, gl }) => {
    if (scene.userData.prepareMotion && !moving) {
      scene.userData.prepareMotion = false;
      // Exercise the actual drawing buffer and upload batch attributes once.
      // Fiber clears this scissored pixel in the normal pass of this same frame.
      const previews = new Group();
      scene.traverse(child => {
        if (!(child instanceof Mesh) || child.userData.batched || child.userData.inspectionOnly) return;
        const finish: MeshStandardMaterial = child.userData.finish ?? child.material;
        if (child.userData.filterFaces && !child.userData.prepared && !isolate) {
          prepareOrbit(child.userData.filterFaces, camera.position, child.parent!.position.y);
          child.geometry.index!.clearUpdateRanges();
          child.userData.prepared = true;
        }
        const material = child.userData.preview ??= previewMaterial(finish);
        material.transparent = finish.transparent;
        material.side = finish.transparent ? finish.side : FrontSide;
        previews.add(new Mesh(child.geometry, material));
      });
      const scissor = gl.getScissor(new Vector4());
      const enabled = gl.getScissorTest();
      const clear = gl.autoClear;
      try {
        gl.autoClear = false;
        gl.setScissor(0, 0, 1, 1);
        gl.setScissorTest(true);
        gl.render(previews, camera);
      } finally {
        gl.setScissorTest(enabled);
        gl.setScissor(scissor);
        gl.autoClear = clear;
      }
    }
  });
  // Only a handful of batches and drive meshes depend on the eye.
  // Build this list when assembly state changes, outside the orbit loop.
  const camera = useThree(state => state.camera);
  const renderer = useThree(state => state.gl);
  const viewport = useRef(new Vector4()).current;
  const updates = useRef<Array<(eye: Vector3) => void>>([]);
  function prepare(eye: Vector3) {
    if (scene.userData.software) {
      camera.updateMatrixWorld();
      // Three rounds the WebGL viewport but floors the backing buffer.
      // Even a single pixel of difference changes which samples are hit.
      renderer.getCurrentViewport(viewport);
    }
    for (const update of updates.current) update(eye);
  }
  useLayoutEffect(() => {
    updates.current.length = 0;
    for (const part of assets[view].nodes) {
      const node = scene.getObjectByName(part.node)!;
      node.visible = !isolate || part.id === selected;
      if (isolate && node.visible) {
        const center = node.userData.studyCenter as Vector3;
        const scale = node.userData.fit as number;
        node.scale.setScalar(scale);
        node.position.copy(center).multiplyScalar(-scale).add(targets.studies);
      } else {
        node.scale.setScalar(1);
        node.position.set(0, 0, 0);
      }
      const lift = 'lift' in part ? part.lift : part.id === selected ? .06 : 0;
      if (!isolate) node.position.y = lift * spread / 100;
      node.traverse(child => {
        if (!(child instanceof Mesh)) return;
        const finish: MeshStandardMaterial = child.userData.finish ??= child.material;
        child.visible = !(moving && !isolate && child.userData.inspectionOnly);
        if (child.userData.motionBatch) child.visible = moving && !isolate;
        if (child.userData.batched && moving && !isolate) child.visible = false;
        if (part.id === 'hdd') {
          if (finish.name === 'Bay sheet') child.visible = !cutaway && !isolate;
          else if (finish.name.startsWith('Cover')) child.visible &&= !cutaway;
          else child.visible = cutaway || !hiddenByLid.includes(finish.name);
        }
        // Draw the opaque bay sheet ahead of the lid and the chassis last
        // so the depth test can reject covered fragments during motion.
        child.renderOrder = moving && !isolate
          ? finish.name === 'Bay sheet' ? -1 : part.id === 'board' ? 1 : 0
          : 0;
        const reveal = !isolate && selected === 'cpu' && part.id === 'heatpipe';
        finish.transparent = reveal;
        finish.opacity = reveal ? .48 : 1;
        finish.depthWrite = !reveal;
        finish.emissive.setHex(!isolate && part.id === selected ? 0x011519 : 0);
        if (moving && child.visible) {
          if (!isolate) {
            const { underLid, filterFaces, filterSamples } = child.userData;
            const offset = node.position.y;
            if (underLid && !cutaway) {
              updates.current.push(eye => { child.visible = !behindDriveLid(underLid, eye, offset); });
            }
            if (filterFaces) {
              updates.current.push(eye => {
                if (!child.visible) return;
                filterFaces(eye.x, eye.y-offset, eye.z, reveal);
                if (filterSamples && viewport.x === 0 && viewport.y === 0) {
                  filterSamples(camera, offset, viewport.z, viewport.w);
                }
              });
            }
          }
          const preview: MeshBasicMaterial = child.userData.preview ??= previewMaterial(finish);
          if (!finish.vertexColors) preview.color.copy(finish.color).add(finish.emissive);
          preview.transparent = reveal;
          preview.side = reveal ? finish.side : FrontSide;
          preview.opacity = finish.opacity;
          preview.depthWrite = !reveal;
          child.material = preview;
        } else {
          child.material = finish;
        }
      });
    }
    // All model transforms are settled here. Camera motion never changes
    // the local matrices of the static GLB primitives.
    scene.updateMatrixWorld(true);
    invalidate();
  }, [scene, view, selected, isolate, spread, moving, photo, cutaway, invalidate, camera, renderer, viewport]);

  return <>
    {moving && !isolate && <MotionQueue prepare={prepare} />}
    <primitive object={scene} onClick={isolate ? undefined : (event: import('@react-three/fiber').ThreeEvent<MouseEvent>) => {
      // Three raycasts hidden meshes too. Only the visible motion batches
      // or inspection meshes can claim a click. Isolation has no other target.
      if (event.delta > 4 || !event.object.visible) return;
      event.stopPropagation();
      const part = assets[view].nodes.find(item => {
        const node = scene.getObjectByName(item.node)!;
        return node.getObjectById(event.object.id);
      });
      if (part) select(part.id);
    }} />
  </>;
}

// Isolated board width is 234 mm. Convert chassis XY into Three.js XZ.
function boardTarget(key: keyof typeof closeups) {
  const { x, y } = closeups[key];
  return new Vector3(x * .234 / 330, .015, -y * .234 / 330);
}

const targets = {
  power: boardTarget('power'),
  ribbon: boardTarget('ribbon'),
  sockets: boardTarget('sockets'),
  bay: boardTarget('bay'),
  ports: boardTarget('ports'),
  overview: new Vector3(0, .09, 0),
  studies: new Vector3(0, .015, 0),
};

function Camera({ reset, view, angle, isolate }: Pick<Props, 'reset' | 'view' | 'angle' | 'isolate'>) {
  const detail = angle === 'sockets' || angle === 'bay' || angle === 'power' || angle === 'ribbon' || angle === 'ports';
  const target = detail ? targets[angle] : targets[view];
  const controls = useRef<Controls>(null);
  const camera = useThree(state => state.camera);
  const size = useThree(state => state.size);
  const gl = useThree(state => state.gl);
  const invalidate = useThree(state => state.invalidate);
  const get = useThree(state => state.get);
  // Without damping or autorotation, the native controls update directly
  // on pointer and wheel input. Keyboard and presets update explicitly.
  useLayoutEffect(() => {
    const orbit = new Controls(camera, gl.domElement);
    controls.current = orbit;
    orbit.enablePan = isolate;
    orbit.minDistance = isolate ? .045 : .21;
    orbit.maxDistance = maxOrbit;
    function quality(bound: 'min' | 'max') {
      const { performance, set } = get();
      if (performance.current !== performance[bound]) {
        set({ performance: { ...performance, current: performance[bound] } });
      }
    }
    const end = onMotionEnd(() => quality('max'));
    const change = () => {
      quality('min');
      end.restart(get().performance.debounce);
      invalidate();
    };
    orbit.addEventListener('change', change);
    return () => {
      end.cancel();
      quality('max');
      orbit.removeEventListener('change', change);
      orbit.dispose();
      controls.current = null;
    };
  }, [camera, gl, isolate, invalidate, get]);
  useLayoutEffect(() => {
    const distance = (detail ? .082 : view === 'overview' ? .59 : .49) * Math.max(1, size.height / size.width);
    if (view === 'overview') camera.position.set(.42, .42, .8);
    else if (angle === 'ports') camera.position.set(1, .72, .25);
    else if (detail) camera.position.set(.12, 1, .52);
    else if (angle === 'top') camera.position.set(0, 1, .0001);
    else if (angle === 'bottom') camera.position.set(0, -1, .0001);
    else camera.position.set(.04, .95, .45);
    camera.position.normalize().multiplyScalar(distance).add(target);
    controls.current?.target.copy(target);
    controls.current?.update();
    invalidate();
  }, [reset, angle, view, target, size.width, size.height, camera, gl, isolate, invalidate, get]);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute('aria-label', 'Orbit laptop with arrow keys and zoom with plus or minus' +
      (isolate ? '. Pan with Shift and arrow keys.' : ''));
    const angle = new Spherical();
    const offset = new Vector3();
    function move(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (isolate && e.shiftKey && e.key.startsWith('Arrow')) {
        e.preventDefault();
        const x = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft');
        const y = Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp');
        controls.current?.pan(x * 12, y * 12);
        return;
      }
      const pivot = controls.current?.target ?? target;
      angle.setFromVector3(offset.copy(camera.position).sub(pivot));
      switch (e.key) {
        case 'ArrowLeft': angle.theta -= .15; break;
        case 'ArrowRight': angle.theta += .15; break;
        case 'ArrowUp': angle.phi -= .15; break;
        case 'ArrowDown': angle.phi += .15; break;
        case '+': case '=': angle.radius *= .9; break;
        case '-': angle.radius *= 1.1; break;
        default: return;
      }
      e.preventDefault();
      angle.phi = Math.max(.05, Math.min(Math.PI - .05, angle.phi));
      camera.position.setFromSpherical(angle).add(pivot);
      controls.current?.update();
    }
    canvas.addEventListener('keydown', move);
    return () => canvas.removeEventListener('keydown', move);
  }, [camera, gl, target, isolate]);

  return null;
}

export default function Scene(props: Props) {
  const software = useRef(false);
  const [model, setModel] = useState<{ scene: Group; view: View }>();
  const [supported, setSupported] = useState(false);
  const fail = useRef(props.fallback);
  fail.current = props.fallback;
  useEffect(() => {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) {
      fail.current();
      return;
    }
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    setSupported(true);
  }, []);

  useEffect(() => {
    if (!supported) return;
    const asset = assets[props.view];
    setModel(undefined);
    let active = true;
    let loaded: Group | undefined;
    const controller = new AbortController();
    async function load() {
      const bytes = await modelBytes(asset.file, controller.signal);
      if (!active) return;
      const { scene } = await new GLTFLoader().parseAsync(bytes, '');
      if (!active) return release(scene);
      loaded = scene;
      if (scene.children.length !== asset.nodes.length || asset.nodes.some(part =>
        scene.children.filter(child => child.name === part.node).length !== 1
      )) {
        throw new Error('Invalid overview bindings');
      }
      for (const node of scene.children) {
        if (node.name === 'study_fan') addFanHarness(node as Group);
        const bounds = new Box3().setFromObject(node);
        node.userData.studyCenter = bounds.getCenter(new Vector3());
        const size = bounds.getSize(new Vector3());
        node.userData.fit = .234 / Math.max(size.x, size.y, size.z);
      }
      let cell: ReturnType<typeof cellFinish> | undefined;
      let grain: ReturnType<typeof machiningMap> | undefined;
      scene.traverse(child => {
        if (!(child instanceof Mesh)) return;
        if (child.parent?.name === 'study_hdd' &&
            ['Aluminium', 'Illustrative controller', 'PCB'].includes(child.material.name)) {
          child.geometry.computeBoundingBox();
          child.userData.underLid = child.geometry.boundingBox;
        }
        if (child.material.name === 'Polished platter') finishPlatter(child);
        else child.material = child.material.clone();
        const part = child.parent?.name;
        const metal = child.material.name;
        if (part === 'study_fan' && metal === 'Aluminium') fanLabel(child);
        if (part === 'study_fan' && metal === 'Bezel') finishFanDuct(child);
        if (part === 'study_battery' && metal === 'Pack film') finishPackFilm(child);
        if (part === 'study_memory' && metal === 'Contacts') finishMemoryContacts(child);
        if (part === 'study_rtc' && (metal === 'Aluminium' || metal === 'Nickel crimp')) {
          finishCell(child, cell ??= cellFinish());
        }
        if (part === 'study_wifi') {
          if (metal === 'Matte label') radioLabel(child);
          if (metal === 'Keys' || metal === 'Brushed edge') {
            const dark = metal === 'Keys';
            child.geometry.dispose();
            child.geometry = antennaLead(dark ? -.038 : -.033);
            child.material.color.set(dark ? 0x29292c : 0xc2bdb5);
            child.material.metalness = .02;
            child.material.roughness = .53;
          }
          if (metal === 'Aluminium') finishMetal(child, grain ??= machiningMap());
        }
        if (part === 'study_cpu' && metal === 'PCB') finishSubstrate(child);
        if (part === 'study_cpu' && metal === 'Brushed edge') {
          const original = child.geometry;
          child.geometry = solderJoints(original);
          if (child.geometry !== original) original.dispose();
        }
        if ((part === 'study_heatpipe' && metal === 'Copper') ||
            (part === 'study_heatsink' && (metal === 'Copper' || metal === 'Aluminium')) ||
            (part === 'study_hdd' && metal === 'Cover steel')) {
          finishMetal(child, grain ??= machiningMap());
        }
      });
      if (props.view === 'studies') {
        scene.userData.software = software.current;
        for (const part of assets.studies.nodes) {
          const node = scene.getObjectByName(part.node)! as Group;
          if (part.id === 'hdd') {
            batchSolids(node, [], true, software.current);
            continue;
          }
          const details = fineDetails[part.id];
          for (const child of node.children) {
            if (child instanceof Mesh && details?.includes(child.material.name)) {
              child.userData.inspectionOnly = true;
            }
          }
          batchSolids(node, details, false, software.current);
          if (part.id === 'board') boardDetails(node);
          if (part.id === 'memory') memoryDetails(node);
          if (part.id === 'heatpipe') {
            // Detail the inspection mesh after the solid motion copy is complete.
            for (const child of node.children) {
              if (child instanceof Mesh && child.material.name === 'Copper') copperPatina(child);
            }
            addClampDetails(node);
          }
        }
      }
      scene.traverse(child => {
        if (child instanceof Mesh) {
          child.updateMatrix();
          child.matrixAutoUpdate = false;
        }
      });
      setModel({ scene, view: props.view });
    }
    load().catch(() => { if (active) fail.current(); });
    return () => {
      active = false;
      controller.abort();
      if (loaded) release(loaded);
    };
  }, [props.view, supported]);

  if (!supported) return <p role="status">Checking WebGL…</p>;

  const ready = model?.view === props.view;
  return <>
    {!ready && <p role="status" className="absolute p-5">Loading laptop…</p>}
    <Canvas gl={defaults => {
      // The low-latency hint belongs to the first context request. Browsers
      // without support can ignore it or fall back to Three's normal context.
      const context = (defaults.canvas as HTMLCanvasElement).getContext('webgl2', {
        alpha: true, antialias: false, depth: true, stencil: false,
        powerPreference: 'high-performance', desynchronized: true,
      });
      const renderer = new WebGLRenderer({ ...defaults, antialias: false, context: context ?? undefined });
      software.current = softwareRasterizer(renderer.getContext());
      return renderer;
    }} performance={{ debounce: 650, min: props.photo ? .36 : .45 }} frameloop="demand" dpr={[1, 1.5]} camera={{ fov: 44, near: .01, far: 5 }}
      onCreated={({ gl }) => {
        frameCounters.set(gl.domElement, () => gl.info.render.frame);
        resourceCounters.set(gl.domElement, () => ({
          frame: gl.info.render.frame, ...gl.info.memory, programs: gl.info.programs?.length ?? 0,
        }));
        gl.domElement.addEventListener('webglcontextlost', () => {
          if (gl.domElement.isConnected) fail.current();
        }, { once: true });
      }}>
      <MotionResolution />
      <Studio />
      <hemisphereLight intensity={.5} />
      <directionalLight position={[2, 4, 3]} intensity={1.2} />
      <directionalLight position={[-3, 1, -2]} intensity={.8} />
      {ready && <Model {...props} scene={model.scene} />}
      {ready && props.photo && <Reference extract={props.extract} alignment={props.alignment} scene={model.scene} file={props.photo} opacity={props.opacity} onError={props.photoFailed} />}
      <Camera key={props.isolate ? props.selected : props.view} angle={props.angle} isolate={props.isolate} reset={props.reset} view={props.view} />
    </Canvas>
  </>;
}
