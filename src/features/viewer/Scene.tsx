import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { batchSolids } from './motion';
import { frameCounters } from './OrbitTest';
import { crops, extractCrop } from './serviceTextures';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { FrontSide, Matrix3, Box3, EquirectangularReflectionMapping, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Spherical, SRGBColorSpace, Texture, Vector3 } from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { OrbitControls as Controls } from 'three-stdlib';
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
  type Patch = { texture: Texture; transform: Matrix3 };
  const [maps, setMaps] = useState<Map<string, Patch>>();
  const fail = useRef(onError);
  fail.current = onError;
  useEffect(() => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    const patches = new Map<string, Patch>();
    setMaps(undefined);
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
          patches.set(name, { texture, transform });
        }
        setMaps(patches);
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
  const warp = useRef({ value: new Matrix3() });
  const framing = useRef({ value: new Vector3() });
  const strength = useRef({ value: opacity / 100 });
  useLayoutEffect(() => {
    warp.current.value.fromArray(alignment.transform).transpose();
    framing.current.value.set(alignment.horizontal / 100, -alignment.vertical / 100, alignment.zoom / 100);
    strength.current.value = opacity / 100;
    invalidate();
  }, [opacity, alignment, invalidate]);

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
      if (group === 'study_cpu' || group === 'study_memory') return;
      if (group === 'study_hdd' && !finish.name.startsWith('Cover') && finish.name !== 'Bay sheet') return;
      const patch = maps.get('full') ?? maps.get(group ?? '');
      if (!patch) return;
      const preview: MeshBasicMaterial = child.userData.preview ??= previewMaterial(finish);
      for (const surface of [finish, preview]) materials.set(surface, [surface.onBeforeCompile, patch]);
    });
    for (const [material, [original, patch]] of materials) {
      material.onBeforeCompile = (shader, renderer) => {
        original.call(material, shader, renderer);
        shader.uniforms.referencePhoto = { value: patch.texture };
        shader.uniforms.cropTransform = { value: patch.transform };
        shader.uniforms.useAlbedo = { value: maps.has('full') ? 0 : 1 };
        shader.uniforms.warp = warp.current;
        shader.uniforms.framing = framing.current;
        shader.uniforms.photoStrength = strength.current;
        // Interpolate homogeneous coordinates. Dividing before interpolation
        // would warp large triangles across the board and battery.
        shader.vertexShader = `varying vec4 photoCoord;
          uniform mat3 warp, cropTransform;
          uniform vec3 framing;
        ` + shader.vertexShader.replace(
          '#include <begin_vertex>', `#include <begin_vertex>
          vec2 plan = (vec2(position.x / 0.330, -position.z / 0.230) - framing.xy) / framing.z + 0.5;
          vec3 mapped = cropTransform * warp * vec3(plan.x, 1.0 - plan.y, 1.0);
          photoCoord = vec4(mapped.x, mapped.z - mapped.y, mapped.z, normal.y);`);
        shader.fragmentShader = `varying vec4 photoCoord;
          uniform sampler2D referencePhoto;
          uniform float photoStrength, useAlbedo;
        ` + shader.fragmentShader.replace('#include <map_fragment>', `
          #include <map_fragment>
          vec2 uvPhoto = photoCoord.xy / max(photoCoord.z, 0.00001);
          vec4 sampleColor = texture2D(referencePhoto, uvPhoto);
          if (any(greaterThan(abs(uvPhoto - 0.5), vec2(0.5)))) sampleColor.a = 0.0;
          float blend = smoothstep(0.25, 0.9, photoCoord.w) * sampleColor.a * photoStrength;
          diffuseColor.rgb = mix(diffuseColor.rgb, sampleColor.rgb, blend * useAlbedo);
        `).replace('#include <opaque_fragment>', `
          outgoingLight = mix(outgoingLight, sampleColor.rgb, blend * (1.0 - useAlbedo));
          #include <opaque_fragment>`);
      };
      material.needsUpdate = true;
    }
    invalidate();
    return () => {
      for (const [material, [original]] of materials) {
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
      shader.fragmentShader = 'uniform vec3 highlight;\n' + shader.fragmentShader.replace(
        '#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb += highlight;');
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
        child.visible = !(moving && !isolate && fineDetails[part.id]?.includes(finish.name));
        if (child.userData.motionBatch) child.visible = moving && !isolate;
        if (child.userData.batched && moving && !isolate) child.visible = false;
        if (part.id === 'hdd') {
          if (finish.name === 'Bay sheet') child.visible = !cutaway && !isolate;
          else child.visible = cutaway ? !finish.name.startsWith('Cover') : !hiddenByLid.includes(finish.name);
        }
        const reveal = !isolate && selected === 'cpu' && part.id === 'heatpipe';
        finish.transparent = reveal;
        finish.opacity = reveal ? .48 : 1;
        finish.depthWrite = !reveal;
        finish.emissive.setHex(!isolate && part.id === selected ? 0x011519 : 0);
        if (moving) {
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
    invalidate();
  }, [scene, view, selected, isolate, spread, moving, photo, cutaway, invalidate]);

  return <primitive object={scene} onClick={(event: import('@react-three/fiber').ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > 4) return;
    const part = assets[view].nodes.find(item => {
      const node = scene.getObjectByName(item.node)!;
      return node.getObjectById(event.object.id);
    });
    if (part) select(part.id);
  }} />;
}

// Isolated board width is 234 mm. Convert chassis XY into Three.js XZ.
function boardTarget(key: keyof typeof closeups) {
  const { x, y } = closeups[key];
  return new Vector3(x * .234 / 330, .015, -y * .234 / 330);
}

const targets = {
  power: boardTarget('power'),
  ribbon: boardTarget('ribbon'),
  ports: boardTarget('ports'),
  overview: new Vector3(0, .09, 0),
  studies: new Vector3(0, .015, 0),
};

function Camera({ reset, view, angle, isolate }: Pick<Props, 'reset' | 'view' | 'angle' | 'isolate'>) {
  const detail = angle === 'power' || angle === 'ribbon' || angle === 'ports';
  const target = detail ? targets[angle] : targets[view];
  const controls = useRef<Controls>(null);
  const { camera, size, gl, invalidate } = useThree();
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
  }, [reset, angle, view, target, size.width, size.height, camera, invalidate]);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute('aria-label', 'Orbit laptop with arrow keys and zoom with plus or minus');
    function move(e: KeyboardEvent) {
      const pivot = controls.current?.target ?? target;
      const angle = new Spherical().setFromVector3(camera.position.clone().sub(pivot));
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
      invalidate();
    }
    canvas.addEventListener('keydown', move);
    return () => canvas.removeEventListener('keydown', move);
  }, [camera, gl, invalidate, target]);

  return <OrbitControls regress ref={controls} enableDamping={false} enablePan={isolate}
    target={target} minDistance={isolate ? .045 : .21} maxDistance={2} />;
}

export default function Scene(props: Props) {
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
      const response = await fetch(modelUrl(asset.file), { signal: controller.signal });
      if (!response.ok) throw new Error('Model unavailable');
      const { scene } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '');
      if (!active) return release(scene);
      loaded = scene;
      if (scene.children.length !== asset.nodes.length || asset.nodes.some(part =>
        scene.children.filter(child => child.name === part.node).length !== 1
      )) {
        throw new Error('Invalid overview bindings');
      }
      for (const node of scene.children) {
        const bounds = new Box3().setFromObject(node);
        node.userData.studyCenter = bounds.getCenter(new Vector3());
        const size = bounds.getSize(new Vector3());
        node.userData.fit = .234 / Math.max(size.x, size.y, size.z);
      }
      scene.traverse(child => {
        if (!(child instanceof Mesh)) return;
        child.material = child.material.clone();
      });
      if (props.view === 'studies') {
        for (const part of assets.studies.nodes) {
          if (part.id !== 'hdd') batchSolids(scene.getObjectByName(part.node)! as Group, fineDetails[part.id]);
        }
      }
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
    <Canvas gl={{ antialias: false }} performance={{ debounce: 650, min: props.photo ? .36 : .45 }} frameloop="demand" dpr={[1, 1.5]} camera={{ fov: 44, near: .01, far: 5 }}
      onCreated={({ gl }) => {
        frameCounters.set(gl.domElement, () => gl.info.render.frame);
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
