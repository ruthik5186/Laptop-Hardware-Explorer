import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Box3, Group, Mesh, MeshStandardMaterial, Spherical, Vector3 } from 'three';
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
  scene.traverse(object => {
    if (object instanceof Mesh) {
      object.geometry.dispose();
      object.material.dispose();
    }
  });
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
          child.material.emissive.setHex(part.id === selected ? 0x07454e : 0);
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
    const distance = (view === 'overview' ? .64 : .54) * Math.max(1, size.height / size.width);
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

  return <OrbitControls ref={controls} enableDamping={false} enablePan={false}
    target={target} minDistance={.32} maxDistance={2} />;
}

export default function Scene(props: Props) {
  const [model, setModel] = useState<Group>();
  const fail = useRef(props.fallback);
  fail.current = props.fallback;
  useEffect(() => {
    const asset = assets[props.view];
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) {
      fail.current();
      return;
    }
    probe.getExtension('WEBGL_lose_context')?.loseContext();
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
      setModel(scene);
    }
    load().catch(() => { if (active) fail.current(); });
    return () => {
      active = false;
      controller.abort();
      if (loaded) release(loaded);
    };
  }, [props.view]);

  if (!model) return <p role="status" className="p-5">Loading laptop…</p>;
  return <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ fov: 44, near: .01, far: 5 }}
    onCreated={({ gl }) => {
      gl.domElement.addEventListener('webglcontextlost', () => {
        if (gl.domElement.isConnected) fail.current();
      }, { once: true });
    }}>
    <hemisphereLight intensity={2} />
    <directionalLight position={[2, 4, 3]} intensity={2.5} />
    <directionalLight position={[-3, 1, -2]} intensity={1.4} />
    <Model {...props} scene={model} />
    <Camera reset={props.reset} view={props.view} />
  </Canvas>;
}
