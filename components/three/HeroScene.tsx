"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import ParticleField from "./ParticleField";
import FloatingShapes from "./FloatingShapes";

function MouseLight({ mouse }: { mouse: React.RefObject<{ x: number; y: number }> }) {
  const light = useRef<import("three").PointLight>(null);

  useFrame(() => {
    if (!light.current) return;
    const target = mouse.current ?? { x: 0, y: 0 };
    light.current.position.x += (target.x * 4 - light.current.position.x) * 0.05;
    light.current.position.y += (target.y * 3 - light.current.position.y) * 0.05;
  });

  return (
    <pointLight
      ref={light}
      position={[0, 0, 3]}
      intensity={2.2}
      color="#7c5cff"
      distance={14}
    />
  );
}

function Scene({ mouse }: { mouse: React.RefObject<{ x: number; y: number }> }) {
  useFrame(({ camera }) => {
    const target = mouse.current ?? { x: 0, y: 0 };
    camera.position.x += (target.x * 0.6 - camera.position.x) * 0.02;
    camera.position.y += (target.y * 0.4 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <MouseLight mouse={mouse} />
      <pointLight position={[-4, -2, -3]} intensity={1.2} color="#22d3ee" />
      <directionalLight position={[3, 4, 5]} intensity={0.5} />
      <ParticleField />
      <FloatingShapes mouse={mouse} />
      <fog attach="fog" args={["#05050a", 6, 16]} />
    </>
  );
}

export default function HeroScene({
  mouse,
}: {
  mouse: React.RefObject<{ x: number; y: number }>;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6], fov: 45 }}
      className="!absolute inset-0"
    >
      <Scene mouse={mouse} />
    </Canvas>
  );
}
