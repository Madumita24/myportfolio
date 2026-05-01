import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useMemo, useRef, Suspense, useEffect, useState } from "react";
import * as THREE from "three";

const Particles = ({ scroll }: { scroll: { v: number } }) => {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const N = 1200;
    const arr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 2.6 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.04;
    ref.current.rotation.x += delta * 0.015;
    const s = 1 + scroll.v * 0.6;
    ref.current.scale.setScalar(s);
  });
  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial transparent color="#c9a0dc" size={0.045} sizeAttenuation depthWrite={false} opacity={0.85} />
    </points>
  );
};

const MorphBlob = ({ scroll }: { scroll: { v: number } }) => {
  const ref = useRef<THREE.Mesh>(null);
  const matRef = useRef<any>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.18 + scroll.v * Math.PI;
    ref.current.rotation.x = Math.sin(t * 0.25) * 0.3 + scroll.v * 0.8;
    // scroll-driven position drift
    ref.current.position.x = Math.sin(scroll.v * Math.PI * 2) * 1.2;
    ref.current.position.y = -scroll.v * 1.5 + Math.sin(t * 0.5) * 0.15;
    const s = 1 + Math.sin(scroll.v * Math.PI) * 0.3;
    ref.current.scale.setScalar(s);
    if (matRef.current) {
      matRef.current.distort = 0.35 + scroll.v * 0.4;
      matRef.current.speed = 1.5 + scroll.v * 2.5;
    }
  });
  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.4}>
      <mesh ref={ref}>
        <sphereGeometry args={[1.5, 128, 128]} />
        <MeshDistortMaterial
          ref={matRef}
          color="#9b72cf"
          distort={0.45}
          speed={2}
          roughness={0.15}
          metalness={0.4}
          emissive={new THREE.Color("#e8c5d0")}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
};

const WireIco = ({ scroll }: { scroll: { v: number } }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = -t * 0.35;
    ref.current.rotation.z = t * 0.12;
    ref.current.position.x = -Math.sin(scroll.v * Math.PI * 2) * 1.8;
    ref.current.position.y = scroll.v * 1.2;
    const s = 0.7 + scroll.v * 0.6;
    ref.current.scale.setScalar(s);
  });
  return (
    <Float speed={2} rotationIntensity={0.7} floatIntensity={1}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshStandardMaterial
          color="#f8e8ee"
          wireframe
          emissive={new THREE.Color("#c9a0dc")}
          emissiveIntensity={0.7}
        />
      </mesh>
    </Float>
  );
};

const TorusRing = ({ scroll }: { scroll: { v: number } }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.3 + scroll.v * 2;
    ref.current.rotation.y = t * 0.2;
    ref.current.position.z = -1 + scroll.v * 2;
  });
  return (
    <mesh ref={ref} position={[0, 0, -1]}>
      <torusGeometry args={[2.4, 0.04, 16, 100]} />
      <meshStandardMaterial color="#c9a0dc" emissive="#9b72cf" emissiveIntensity={0.6} transparent opacity={0.5} />
    </mesh>
  );
};

const CameraRig = ({ scroll }: { scroll: { v: number } }) => {
  useFrame((state) => {
    const cam = state.camera;
    cam.position.x = Math.sin(scroll.v * Math.PI * 2) * 0.8;
    cam.position.y = -scroll.v * 0.6;
    cam.position.z = 5 + Math.sin(scroll.v * Math.PI) * 0.8;
    cam.lookAt(0, 0, 0);
  });
  return null;
};

export const SceneBackground = () => {
  const scrollRef = useRef({ v: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current.v = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!ready) return null;

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 55 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 3, 5]} intensity={1.2} color="#ffffff" />
          <pointLight position={[-3, -2, -2]} intensity={1.6} color="#e8c5d0" />
          <pointLight position={[3, 2, 2]} intensity={1.4} color="#c9a0dc" />
          <CameraRig scroll={scrollRef.current} />
          <MorphBlob scroll={scrollRef.current} />
          <WireIco scroll={scrollRef.current} />
          <TorusRing scroll={scrollRef.current} />
          <Particles scroll={scrollRef.current} />
        </Suspense>
      </Canvas>
    </div>
  );
};
