import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function MiniWatch() {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.rotation.y += 0.01;
  });
  return (
    <group ref={ref}>
      <mesh>
        <cylinderGeometry args={[1, 1, 0.25, 48]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.12} />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.85, 0.85, 0.04, 48]} />
        <meshStandardMaterial color="#F5F0E8" metalness={0.2} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, 0.7]}>
        <boxGeometry args={[0.04, 0.55, 0.03]} />
        <meshStandardMaterial color="#1A1A28" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, -0.3]}>
        <boxGeometry args={[0.03, 0.75, 0.03]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  );
}

export function MiniWatch3D() {
  return (
    <Canvas camera={{ position: [0, 1.4, 2], fov: 45 }} gl={{ alpha: true, antialias: true }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 3]} intensity={1} color="#E8C97A" />
      <pointLight position={[-2, 2, 2]} intensity={0.4} color="#C9A84C" />
      <Suspense fallback={null}>
        <MiniWatch />
      </Suspense>
    </Canvas>
  );
}
