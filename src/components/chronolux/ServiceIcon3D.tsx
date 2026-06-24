import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";

type IconKind = "shield" | "gear" | "crystal";

function Shield() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.01;
    ref.current.position.y = Math.sin(s.clock.elapsedTime) * 0.1;
  });
  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[0.9, 0]} />
      <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.15} />
    </mesh>
  );
}

function GearIcon() {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.rotation.z += 0.015;
  });
  return (
    <group ref={ref}>
      <mesh>
        <torusGeometry args={[0.7, 0.18, 16, 40]} />
        <meshStandardMaterial color="#E8E8F0" metalness={0.95} roughness={0.08} />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0]} rotation={[0, 0, a]}>
            <boxGeometry args={[0.22, 0.12, 0.22]} />
            <meshStandardMaterial color="#E8E8F0" metalness={0.95} roughness={0.08} />
          </mesh>
        );
      })}
    </group>
  );
}

function Crystal() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.012;
    ref.current.rotation.x += 0.006;
    ref.current.position.y = Math.sin(s.clock.elapsedTime * 1.2) * 0.1;
  });
  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[0.9, 0]} />
      <meshStandardMaterial color="#85B7EB" metalness={0.2} roughness={0} transparent opacity={0.85} />
    </mesh>
  );
}

export function ServiceIcon3D({ kind }: { kind: IconKind }) {
  return (
    <Canvas camera={{ position: [0, 0, 2.6], fov: 45 }} gl={{ alpha: true, antialias: true }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 2, 3]} intensity={1.1} color="#E8C97A" />
      <pointLight position={[-2, -2, 2]} intensity={0.4} color="#C9A84C" />
      <Suspense fallback={null}>
        {kind === "shield" && <Shield />}
        {kind === "gear" && <GearIcon />}
        {kind === "crystal" && <Crystal />}
      </Suspense>
    </Canvas>
  );
}
