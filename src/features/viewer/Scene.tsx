import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Group, Mesh, MeshStandardMaterial, Spherical, Vector3 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { OrbitControls as Controls } from 'three-stdlib';
import { parts, type Part } from './parts';

type Props = {
  selected: Part;
  select: (id: Part) => void;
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

function Model({ scene, selected, spread, select }: Props & { scene: Group }) {
  const invalidate = useThree(state => state.invalidate);
  useLayoutEffect(() => {
    for (const part of parts) {
      const node = scene.getObjectByName(part.id)!;
      node.position.y = part.lift * spread / 100;
      node.traverse(child => {
        if (child instanceof Mesh && child.material instanceof MeshStandardMaterial) {
          child.material.emissive.setHex(part.id === selected ? 0x07454e : 0);
        }
      });
    }
    invalidate();
  }, [scene, selected, spread, invalidate]);

  return <primitive object={scene} onClick={(event: import('@react-three/fiber').ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > 4) return;
    const part = parts.find(item => {
      const node = scene.getObjectByName(item.id)!;
      return node.getObjectById(event.object.id);
    });
    if (part) select(part.id);
  }} />;
}

const target = new Vector3(0, .09, 0);

function Camera({ reset }: { reset: number }) {
  const controls = useRef<Controls>(null);
  const { camera, size, gl, invalidate } = useThree();
  useLayoutEffect(() => {
    const distance = .64 * Math.max(1, size.height / size.width);
    camera.position.set(.42, .42, .8).normalize().multiplyScalar(distance).add(target);
    controls.current?.target.copy(target);
    controls.current?.update();
    invalidate();
  }, [reset, size.width, size.height, camera, invalidate]);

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
  }, [camera, gl, invalidate]);

  return <OrbitControls ref={controls} enableDamping={false} enablePan={false}
    target={target} minDistance={.32} maxDistance={2} />;
}

export default function Scene(props: Props) {
  const [model, setModel] = useState<Group>();
  const fail = useRef(props.fallback);
  fail.current = props.fallback;
  useEffect(() => {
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
      const response = await fetch(import.meta.env.BASE_URL + 'models/overview.glb', { signal: controller.signal });
      if (!response.ok) throw new Error('Model unavailable');
      const { scene } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '');
      if (!active) return release(scene);
      loaded = scene;
      if (parts.some(part => scene.children.filter(child => child.name === part.id).length !== 1)) {
        throw new Error('Invalid overview bindings');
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
  }, []);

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
    <Camera reset={props.reset} />
  </Canvas>;
}
