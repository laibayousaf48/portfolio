"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

// This component is itself loaded via next/dynamic with { ssr: false } from
// Hero.tsx, so it only ever renders on the client — safe to read `window`
// synchronously here without risking a hydration mismatch.
function isSmallTouchDevice() {
  return window.matchMedia("(pointer: coarse)").matches && window.innerWidth < 640;
}

export default function SceneCanvas() {
  const mouse = useRef({ x: 0, y: 0 });
  const [supported] = useState(() => !isSmallTouchDevice());
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  if (!supported || prefersReduced) {
    return (
      <div
        aria-hidden
        className="absolute inset-0 animate-glow bg-[radial-gradient(circle_at_50%_35%,rgba(124,92,255,0.35),transparent_60%)]"
      />
    );
  }

  return <HeroScene mouse={mouse} />;
}
