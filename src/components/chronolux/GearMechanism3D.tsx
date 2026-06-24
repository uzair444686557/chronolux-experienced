import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Mechanism() {
  const ref = useRef<THREE.Group>(null);
  const gears = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.3) * 0.4;
      ref.current.rotation.x = -0.3 + Math.sin(s.clock.elapsedTime * 0.2) * 0.1;
    }
    gears.current.forEach((g, i) => {
      if (g) g.rotation.z += 0.01 * (i % 2 === 0 ? 1 : -1) * (1 + i * 0.15);
    });
  });

  const layout: { pos: [number, number, number]; r: number; color: string }[] = [
    { pos: [0, 0, 0], r: 1.0, color: "#C9A84C" },
    { pos: [1.4, 0.2, 0.2], r: 0.55, color: "#E8E8F0" },
    { pos: [-1.3, 0.4, -0.1], r: 0.5, color: "#E8E8F0" },
    { pos: [0.8, -1.2, 0.3], r: 0.6, color: "#C9A84C" },
    { pos: [-0.9, -1.3, -0.2], r: 0.45, color: "#E8C97A" },
    { pos: [1.7, -1.5, -0.3], r: 0.4, color: "#E8E8F0" },
    { pos: [-1.8, -0.6, 0.4], r: 0.35, color: "#C9A84C" },
  ];

  return (
    <group ref={ref}>
      {layout.map((g, i) => (
        <group key={i} position={g.pos}>
          <mesh ref={(m) => { gears.current[i] = m; }}>
            <cylinderGeometry args={[g.r, g.r, 0.12, 36]} />
            <meshStandardMaterial color={g.color} metalness={0.9} roughness={0.15} />
          </mesh>
          {Array.from({ length: 10 }, (_, j) => {
            const a = (j / 10) * Math.PI * 2;
            return (
              <mesh key={j} position={[Math.cos(a) * g.r, 0, Math.sin(a) * g.r]} rotation={[0, -a, 0]}>
                <boxGeometry args={[g.r * 0.22, 0.12, g.r * 0.18]} />
                <meshStandardMaterial color={g.color} metalness={0.9} roughness={0.15} />
              </mesh>
            );
          })}
          <mesh>
            <cylinderGeometry args={[g.r * 0.15, g.r * 0.15, 0.18, 16]} />
            <meshStandardMaterial color="#8B6914" metalness={0.95} roughness={0.1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function GearMechanism3D() {
  return (
    <Canvas camera={{ position: [0, 0.5, 5], fov: 45 }} gl={{ alpha: true, antialias: true }} dpr={[1, 2]}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 4, 5]} intensity={1.1} color="#E8C97A" />
      <pointLight position={[-3, 2, 3]} intensity={0.6} color="#C9A84C" />
      <pointLight position={[2, -2, 2]} intensity={0.3} color="#85B7EB" />
      <Suspense fallback={null}>
        <Mechanism />
      </Suspense>
    </Canvas>
  );
}
