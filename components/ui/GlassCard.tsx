"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function GlassCard({
  children,
  className,
  tilt = true,
  glow = true,
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  glow?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setSpot({ x: px * 100, y: py * 100 });
    if (tilt) {
      const rx = (py - 0.5) * -8;
      const ry = (px - 0.5) * 8;
      setStyle({
        transform: `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`,
      });
    }
  }

  function handleMouseLeave() {
    setStyle({
      transform:
        "perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)",
    });
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-white/[0.03] p-6 transition-[transform] duration-300 ease-out will-change-transform",
        className
      )}
    >
      {glow && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(300px circle at ${spot.x}% ${spot.y}%, rgba(124,92,255,0.15), transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
