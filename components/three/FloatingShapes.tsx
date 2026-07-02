"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Shape({
  position,
  geometry,
  color,
  distort = 0.35,
  speed = 1,
  wireframe = false,
}: {
  position: [number, number, number];
  geometry: "icosahedron" | "torus" | "octahedron";
  color: string;
  distort?: number;
  speed?: number;
  wireframe?: boolean;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += delta * 0.12 * speed;
    mesh.current.rotation.y += delta * 0.08 * speed;
  });

  return (
    <Float speed={1.4 * speed} rotationIntensity={0.5} floatIntensity={1.4}>
      <mesh ref={mesh} position={position}>
        {geometry === "icosahedron" && <icosahedronGeometry args={[1, 1]} />}
        {geometry === "torus" && <torusGeometry args={[0.9, 0.32, 32, 100]} />}
        {geometry === "octahedron" && <octahedronGeometry args={[0.9, 0]} />}
        {wireframe ? (
          <meshBasicMaterial color={color} wireframe transparent opacity={0.5} />
        ) : (
          <MeshDistortMaterial
            color={color}
            distort={distort}
            speed={1.5}
            roughness={0.35}
            metalness={0.25}
          />
        )}
      </mesh>
    </Float>
  );
}

export default function FloatingShapes({
  mouse,
}: {
  mouse: React.RefObject<{ x: number; y: number }>;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!group.current) return;
    const target = mouse.current ?? { x: 0, y: 0 };
    group.current.rotation.y += (target.x * 0.3 - group.current.rotation.y) * 0.03;
    group.current.rotation.x += (target.y * 0.2 - group.current.rotation.x) * 0.03;
  });

  return (
    <group ref={group}>
      <Shape position={[1.8, 0.6, 0]} geometry="icosahedron" color="#7c5cff" distort={0.4} />
      <Shape position={[-2.1, -0.4, -1.5]} geometry="torus" color="#22d3ee" distort={0.25} speed={0.8} />
      <Shape position={[0.2, -1.4, -2.5]} geometry="octahedron" color="#f472b6" distort={0.3} speed={1.2} />
      <Shape position={[-1.3, 1.6, -2]} geometry="icosahedron" color="#7c5cff" wireframe speed={0.6} />
    </group>
  );
}
