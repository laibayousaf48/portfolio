"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;

    function handleMove(e: MouseEvent) {
      x = e.clientX;
      y = e.clientY;
    }

    function tick() {
      cx += (x - cx) * 0.12;
      cy += (y - cy) * 0.12;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${cx - 250}px, ${cy - 250}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("mousemove", handleMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[500px] w-[500px] rounded-full opacity-[0.15] mix-blend-screen will-change-transform md:block"
      style={{
        background:
          "radial-gradient(circle, var(--accent) 0%, var(--accent-2) 40%, transparent 70%)",
        filter: "blur(40px)",
      }}
    />
  );
}
