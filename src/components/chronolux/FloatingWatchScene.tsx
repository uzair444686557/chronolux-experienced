import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useIsMobile } from "@/hooks/useIsMobile";
import { GoldSpinner } from "./GoldSpinner";

const gold = "#C9A84C";
const silver = "#E8E8F0";
const crystal = "#85B7EB";

function Crown() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    const t = s.clock.elapsedTime;
    ref.current.position.y = 1.5 + Math.sin(t * 0.8) * 0.3;
    ref.current.rotation.y += 0.008;
    ref.current.rotation.x += 0.003;
  });
  return (
    <group ref={ref} position={[-3, 1.5, -2]}>
      <mesh>
        <cylinderGeometry args={[0.35, 0.35, 0.18, 12]} />
        <meshStandardMaterial color={gold} metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.12, 24]} />
        <meshStandardMaterial color={gold} metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.08, 24]} />
        <meshStandardMaterial color={gold} metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  );
}

function GearWheel() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    const t = s.clock.elapsedTime;
    ref.current.position.y = -1 + Math.sin(t * 0.6 + 1) * 0.25;
    ref.current.rotation.z += 0.012;
  });
  const teeth = useMemo(() => Array.from({ length: 12 }, (_, i) => i), []);
  return (
    <group ref={ref} position={[3, -1, -2]}>
      <mesh>
        <torusGeometry args={[0.5, 0.12, 16, 40]} />
        <meshStandardMaterial color={silver} metalness={0.95} roughness={0.05} />
      </mesh>
      {teeth.map((i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0]} rotation={[0, 0, a]}>
            <boxGeometry args={[0.18, 0.1, 0.18]} />
            <meshStandardMaterial color={silver} metalness={0.95} roughness={0.05} />
          </mesh>
        );
      })}
      <mesh>
        <cylinderGeometry args={[0.18, 0.18, 0.22, 24]} />
        <meshStandardMaterial color={gold} metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  );
}

function HeroWatch({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const ref = useRef<THREE.Group>(null);
  const hourRef = useRef<THREE.Mesh>(null);
  const minRef = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.004;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -mouse.current.y * 0.3, 0.05);
    const targetY = ref.current.rotation.y + 0; // keep autospin
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, targetY + mouse.current.x * 0.3, 0.05);
    const now = new Date();
    const hours = now.getHours() % 12 + now.getMinutes() / 60;
    const minutes = now.getMinutes() + now.getSeconds() / 60;
    if (hourRef.current) hourRef.current.rotation.z = -(hours / 12) * Math.PI * 2;
    if (minRef.current) minRef.current.rotation.z = -(minutes / 60) * Math.PI * 2;
  });

  const markers = useMemo(() => Array.from({ length: 12 }, (_, i) => i), []);

  return (
    <group ref={ref} position={[0, 0, 0]}>
      {/* Case */}
      <mesh>
        <cylinderGeometry args={[1.8, 1.8, 0.4, 64]} />
        <meshStandardMaterial color={gold} metalness={0.85} roughness={0.08} />
      </mesh>
      {/* Bezel ring */}
      <mesh position={[0, 0.18, 0]}>
        <torusGeometry args={[1.75, 0.08, 16, 64]} />
        <meshStandardMaterial color="#8B6914" metalness={0.95} roughness={0.1} />
      </mesh>
      {/* Face */}
      <mesh position={[0, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.6, 1.6, 0.05, 64]} />
        <meshStandardMaterial color="#F5F0E8" metalness={0.2} roughness={0.4} />
      </mesh>
      {/* Hour markers */}
      {markers.map((i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.sin(a) * 1.4, 0.25, Math.cos(a) * 1.4]}>
            <boxGeometry args={[0.08, 0.04, 0.18]} />
            <meshStandardMaterial color="#1A1A28" metalness={0.6} roughness={0.4} />
          </mesh>
        );
      })}
      {/* Hands - rotate around Z but lie on the face (rotated parent group) */}
      <group position={[0, 0.27, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh ref={hourRef}>
          <boxGeometry args={[0.06, 0.85, 0.04]} />
          <meshStandardMaterial color="#1A1A28" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh ref={minRef}>
          <boxGeometry args={[0.04, 1.25, 0.04]} />
          <meshStandardMaterial color={gold} metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 0.06, 24]} />
          <meshStandardMaterial color={gold} metalness={0.95} roughness={0.1} />
        </mesh>
      </group>
    </group>
  );
}

function Diamond() {
  const ref = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (ref.current) {
      ref.current.position.y = -2 + Math.sin(t * 1.1 + 2) * 0.2;
      ref.current.rotation.y += 0.01;
      ref.current.rotation.x += 0.005;
    }
    if (lightRef.current) {
      lightRef.current.intensity = (Math.sin(t * 2) * 0.5 + 0.5) * 3 + 0.5;
    }
  });
  return (
    <group ref={ref} position={[-2.5, -2, -1.5]}>
      <mesh>
        <octahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial color={crystal} metalness={0.2} roughness={0} transparent opacity={0.7} />
      </mesh>
      <pointLight ref={lightRef} color={gold} intensity={1.5} distance={2.5} />
    </group>
  );
}

function Compass() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    const t = s.clock.elapsedTime;
    ref.current.position.y = 2 + Math.sin(t * 0.7 + 3) * 0.35;
    ref.current.rotation.z += 0.006;
  });
  const points = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);
  return (
    <group ref={ref} position={[2.8, 2, -3]}>
      {points.map((i) => {
        const a = (i / 8) * Math.PI * 2;
        const len = i % 2 === 0 ? 0.7 : 0.42;
        return (
          <mesh key={i} position={[Math.cos(a) * len * 0.5, Math.sin(a) * len * 0.5, 0]} rotation={[0, 0, a]}>
            <boxGeometry args={[len, 0.06, 0.06]} />
            <meshStandardMaterial color={gold} metalness={0.85} roughness={0.15} />
          </mesh>
        );
      })}
      <mesh>
        <cylinderGeometry args={[0.1, 0.1, 0.12, 16]} />
        <meshStandardMaterial color={gold} metalness={0.95} roughness={0.1} />
      </mesh>
    </group>
  );
}

function Spring() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.scale.y = 1 + Math.sin(s.clock.elapsedTime) * 0.3;
    ref.current.rotation.y += 0.005;
  });
  const segs = useMemo(() => {
    const arr: { pos: [number, number, number]; rot: [number, number, number] }[] = [];
    const turns = 5;
    const steps = 30;
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const a = t * Math.PI * 2 * turns;
      arr.push({ pos: [Math.cos(a) * 0.3, t * 1.2 - 0.6, Math.sin(a) * 0.3], rot: [0, -a, Math.PI / 2] });
    }
    return arr;
  }, []);
  return (
    <group ref={ref} position={[0, -3, -1.5]}>
      {segs.map((s, i) => (
        <mesh key={i} position={s.pos} rotation={s.rot}>
          <torusGeometry args={[0.08, 0.025, 8, 12, Math.PI / 2.5]} />
          <meshStandardMaterial color={silver} metalness={0.95} roughness={0.05} />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#E8C97A" />
      <directionalLight position={[-5, -3, 2]} intensity={0.4} color="#85B7EB" />
      <pointLight position={[0, 0, 4]} intensity={0.6} color={gold} />
      <fog attach="fog" args={["#0A0A0F", 6, 18]} />
      <HeroWatch mouse={mouse} />
      <Crown />
      <GearWheel />
      <Diamond />
      <Compass />
      <Spring />
    </>
  );
}

export function FloatingWatchScene() {
  const mouse = useMousePosition();
  const isMobile = useIsMobile();
  return (
    <div className="absolute inset-0" style={{ zIndex: 2 }}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        dpr={isMobile ? 1 : [1, 2]}
      >
        <Suspense fallback={null}>
          <Scene mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export { GoldSpinner };
