import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import horseModel from "@/assets/models/horse-statue.glb.asset.json";
import { SCENE_READY_EVENT } from "./Loader";

// Feel constants.
const SPIN_SPEED = 0.22; // radians per second
const POINTER_YAW = 0.55; // extra turn at the screen edge
const POINTER_PITCH = 0.14;
const FOLLOW = 3.5; // how quickly the sculpture follows the pointer
const MODEL_HEIGHT = 2.7;
const MODEL_WIDTH = 2.1; // widest silhouette while turning

type Pointer = { x: number; y: number };

function Horse({ pointer, spin }: { pointer: React.RefObject<Pointer>; spin: boolean }) {
  const { scene } = useGLTF(horseModel.url);
  const group = useRef<THREE.Group>(null);
  const angle = useRef(-0.6);
  const eased = useRef<Pointer>({ x: 0, y: 0 });
  const announced = useRef(false);
  const viewportWidth = useThree((state) => state.viewport.width);

  // Clone, recast in bronze and normalise size once.
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      const source = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as
        | THREE.MeshStandardMaterial
        | undefined;
      mesh.material = new THREE.MeshStandardMaterial({
        color: "#b9803f",
        metalness: 1,
        roughness: 0.34,
        normalMap: source?.normalMap ?? null,
        envMapIntensity: 1.25,
      });
    });
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = MODEL_HEIGHT / size.y;
    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    return clone;
  }, [scene]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const node = group.current;
    if (!node) return;
    if (spin) angle.current += SPIN_SPEED * dt;
    const k = 1 - Math.exp(-FOLLOW * dt);
    eased.current.x += (pointer.current.x - eased.current.x) * k;
    eased.current.y += (pointer.current.y - eased.current.y) * k;
    node.rotation.y = angle.current + eased.current.x * POINTER_YAW;
    node.rotation.x = eased.current.y * POINTER_PITCH;
    if (!announced.current) {
      announced.current = true;
      window.dispatchEvent(new Event(SCENE_READY_EVENT));
    }
  });

  // Shrink on narrow (portrait) screens so the whole sculpture stays in frame.
  const fit = Math.min(1, (viewportWidth * 0.86) / MODEL_WIDTH);

  return (
    <group ref={group} position={[0, 0.3, 0]} scale={fit}>
      <primitive object={model} />
    </group>
  );
}

useGLTF.preload(horseModel.url);

export default function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [spin, setSpin] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const move = (x: number, y: number) => {
      pointer.current.x = (x / window.innerWidth) * 2 - 1;
      pointer.current.y = (y / window.innerHeight) * 2 - 1;
    };
    const onPointer = (event: PointerEvent) => move(event.clientX, event.clientY);
    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) move(touch.clientX, touch.clientY);
    };
    const onReady = () => setReady(true);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener(SCENE_READY_EVENT, onReady, { once: true });

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotion = () => setSpin(!motion.matches);
    applyMotion();
    motion.addEventListener("change", applyMotion);

    // Stop rendering once the hero has scrolled away: saves battery on phones.
    const node = wrapper.current;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry) setInView(entry.isIntersecting);
    });
    if (node) observer.observe(node);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener(SCENE_READY_EVENT, onReady);
      motion.removeEventListener("change", applyMotion);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrapper}
      data-scene-ready={ready ? "" : undefined}
      className="pointer-events-none absolute inset-0"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0, 0.2, 6], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.12} />
        <spotLight
          position={[4, 6, 5]}
          angle={0.5}
          penumbra={1}
          intensity={120}
          color="#ffd9a8"
        />
        <pointLight position={[-5, 1.5, -3]} intensity={60} color="#ff9a4d" />
        <pointLight position={[3, -2, -4]} intensity={30} color="#9fb6ff" />
        <Environment resolution={256} frames={1}>
          <color attach="background" args={["#050403"]} />
          <Lightformer intensity={4} color="#ffe2b8" position={[0, 6, 2]} scale={[8, 3, 1]} rotation-x={Math.PI / 2} />
          <Lightformer intensity={6} color="#ffb060" position={[-6, 1, 1]} scale={[1.2, 7, 1]} rotation-y={Math.PI / 2} />
          <Lightformer intensity={3} color="#fff4e2" position={[6, 2, 2]} scale={[1, 6, 1]} rotation-y={-Math.PI / 2} />
          <Lightformer intensity={2} color="#c07a3a" position={[0, 1, -7]} scale={[10, 2, 1]} />
          <Lightformer intensity={1.5} color="#ffd0a0" position={[0, -5, 3]} scale={[6, 2, 1]} rotation-x={-Math.PI / 2} />
        </Environment>
        <Suspense fallback={null}>
          <Horse pointer={pointer} spin={spin} />
        </Suspense>
      </Canvas>
    </div>
  );
}
