import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { AdaptiveDpr, OrbitControls } from '@react-three/drei';
import { Box3, EquirectangularReflectionMapping, Group, Mesh, MeshStandardMaterial, Spherical, Texture, Vector3 } from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { OrbitControls as Controls } from 'three-stdlib';
import { assets, type Selection, type View } from './parts';

type Props = {
  view: View;
  selected: Selection;
  isolate: boolean;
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
    for (const material of [object.material].flat()) {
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

function Studio() {
  const { scene, invalidate } = useThree();
  useEffect(() => {
    let active = true;
    const texture = new HDRLoader().load(import.meta.env.BASE_URL + 'models/studio.hdr', map => {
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

function Model({ scene, view, selected, isolate, spread, select }: Props & { scene: Group }) {
  const invalidate = useThree(state => state.invalidate);
  useLayoutEffect(() => {
    for (const part of assets[view].nodes) {
      const node = scene.getObjectByName(part.node)!;
      node.visible = !isolate || part.id === selected;
      if (isolate && node.visible) {
        const center = node.userData.studyCenter as Vector3;
        node.scale.setScalar(2.7);
        node.position.copy(center).multiplyScalar(-2.7).add(targets.studies);
      } else {
        node.scale.setScalar(1);
        node.position.set(0, 0, 0);
      }
      const lift = 'lift' in part ? part.lift : part.id === selected ? .06 : 0;
      if (!isolate) node.position.y = lift * spread / 100;
      node.traverse(child => {
        if (child instanceof Mesh && child.material instanceof MeshStandardMaterial) {
          child.material.emissive.setHex(!isolate && part.id === selected ? 0x011519 : 0);
        }
      });
    }
    invalidate();
  }, [scene, view, selected, isolate, spread, invalidate]);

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

const targets = {
  overview: new Vector3(0, .09, 0),
  studies: new Vector3(0, .015, 0),
};

function Camera({ reset, view }: Pick<Props, 'reset' | 'view'>) {
  const target = targets[view];
  const controls = useRef<Controls>(null);
  const { camera, size, gl, invalidate } = useThree();
  useLayoutEffect(() => {
    const distance = (view === 'overview' ? .59 : .49) * Math.max(1, size.height / size.width);
    if (view === 'overview') camera.position.set(.42, .42, .8);
    else camera.position.set(.04, .95, .45);
    camera.position.normalize().multiplyScalar(distance).add(target);
    controls.current?.target.copy(target);
    controls.current?.update();
    invalidate();
  }, [reset, view, target, size.width, size.height, camera, invalidate]);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute('aria-label', 'Orbit laptop with arrow keys and zoom with plus or minus');
    function move(e: KeyboardEvent) {
      const angle = new Spherical().setFromVector3(camera.position.clone().sub(target));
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
      camera.position.setFromSpherical(angle).add(target);
      controls.current?.update();
      invalidate();
    }
    canvas.addEventListener('keydown', move);
    return () => canvas.removeEventListener('keydown', move);
  }, [camera, gl, invalidate, target]);

  return <OrbitControls regress ref={controls} enableDamping={false} enablePan={false}
    target={target} minDistance={.21} maxDistance={2} />;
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
      const response = await fetch(import.meta.env.BASE_URL + 'models/' + asset.file, { signal: controller.signal });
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
        node.userData.studyCenter = new Box3().setFromObject(node).getCenter(new Vector3());
      }
      scene.traverse(child => {
        if (child instanceof Mesh) child.material = child.material.clone();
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
    <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ fov: 44, near: .01, far: 5 }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', () => {
          if (gl.domElement.isConnected) fail.current();
        }, { once: true });
      }}>
      <AdaptiveDpr />
      <Studio />
      <hemisphereLight intensity={.5} />
      <directionalLight position={[2, 4, 3]} intensity={1.2} />
      <directionalLight position={[-3, 1, -2]} intensity={.8} />
      {ready && <Model {...props} scene={model.scene} />}
      <Camera reset={props.reset} view={props.view} />
    </Canvas>
  </>;
}
