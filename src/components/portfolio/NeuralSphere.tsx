import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useMemo, useRef, Suspense } from "react";
import * as THREE from "three";

const Particles = () => {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(800 * 3);
    for (let i = 0; i < 800; i++) {
      const r = 2.4 + Math.random() * 1.4;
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
    if (ref.current) {
      ref.current.rotation.y += delta * 0.05;
      ref.current.rotation.x += delta * 0.02;
    }
  });
  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        transparent
        color="#c9a0dc"
        size={0.04}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

const Blob = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.15;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
    }
  });
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={ref}>
        <sphereGeometry args={[1.4, 128, 128]} />
        <MeshDistortMaterial
          color="#9b72cf"
          distort={0.45}
          speed={2}
          roughness={0.1}
          metalness={0.3}
          emissive={new THREE.Color("#e8c5d0")}
          emissiveIntensity={0.25}
        />
      </mesh>
    </Float>
  );
};

const InnerSphere = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = -state.clock.elapsedTime * 0.3;
      ref.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial
          color="#f8e8ee"
          wireframe
          emissive={new THREE.Color("#c9a0dc")}
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
};

export const NeuralSphere = () => {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ width: "100%", height: "100%" }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 3, 5]} intensity={1.2} color="#ffffff" />
          <pointLight position={[-3, -2, -2]} intensity={1.5} color="#e8c5d0" />
          <pointLight position={[3, 2, 2]} intensity={1.2} color="#c9a0dc" />
          <Blob />
          <InnerSphere />
          <Particles />
        </Suspense>
      </Canvas>
    </div>
  );
};
