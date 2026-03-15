"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Torus, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function YarnThread({
  radius,
  tube,
  rotationX,
  rotationY,
  rotationZ,
  color,
}: {
  radius: number;
  tube: number;
  rotationX: number;
  rotationY: number;
  rotationZ: number;
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x += 0.003;
      ref.current.rotation.y += 0.005;
    }
  });

  return (
    <Torus
      ref={ref}
      args={[radius, tube, 8, 60]}
      rotation={[rotationX, rotationY, rotationZ]}
    >
      <meshStandardMaterial color={color} roughness={0.9} metalness={0.0} />
    </Torus>
  );
}

function YarnCore() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.85, 32, 32]} />
      <MeshDistortMaterial
        color="#C9583A"
        roughness={0.95}
        metalness={0.0}
        distort={0.18}
        speed={2}
      />
    </mesh>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      groupRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    }
  });

  const threads = useMemo(
    () => [
      { radius: 0.9, tube: 0.045, rx: 0, ry: 0, rz: 0, color: "#FFB5C8" },
      { radius: 0.9, tube: 0.04, rx: Math.PI / 3, ry: 0, rz: 0, color: "#D4A853" },
      { radius: 0.88, tube: 0.042, rx: Math.PI / 6, ry: Math.PI / 4, rz: 0, color: "#8FB78B" },
      { radius: 0.92, tube: 0.038, rx: Math.PI / 2, ry: 0, rz: Math.PI / 5, color: "#FFB5C8" },
      { radius: 0.87, tube: 0.04, rx: Math.PI / 4, ry: Math.PI / 3, rz: Math.PI / 6, color: "#E8748A" },
      { radius: 0.93, tube: 0.035, rx: -Math.PI / 5, ry: Math.PI / 2, rz: 0, color: "#DDD0AE" },
    ],
    []
  );

  return (
    <group ref={groupRef}>
      <YarnCore />
      {threads.map((t, i) => (
        <YarnThread
          key={i}
          radius={t.radius}
          tube={t.tube}
          rotationX={t.rx}
          rotationY={t.ry}
          rotationZ={t.rz}
          color={t.color}
        />
      ))}
    </group>
  );
}

export default function YarnBall3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#FFE4B8" />
      <directionalLight position={[-5, -3, -5]} intensity={0.5} color="#FFB5C8" />
      <pointLight position={[0, 0, 4]} intensity={0.8} color="#FFF9ED" />
      <Scene />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.8}
      />
    </Canvas>
  );
}
