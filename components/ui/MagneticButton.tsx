"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type CommonProps = {
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  children: React.ReactNode;
};

// Native DOM event props whose signatures clash with framer-motion's own
// (e.g. onAnimationStart takes a string/AnimationDefinition, not a DOM event).
type MotionConflicts =
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onDrag"
  | "onDragStart"
  | "onDragEnd";

type AnchorProps = CommonProps &
  Omit<React.ComponentPropsWithoutRef<"a">, keyof CommonProps | MotionConflicts> & {
    as?: "a";
  };

type ButtonProps = CommonProps &
  Omit<React.ComponentPropsWithoutRef<"button">, keyof CommonProps | MotionConflicts> & {
    as: "button";
  };

type MagneticButtonProps = AnchorProps | ButtonProps;

const variants: Record<string, string> = {
  primary:
    "bg-gradient-to-r from-accent to-accent-2 text-black shadow-[0_0_30px_-5px_var(--accent)] hover:shadow-[0_0_45px_-5px_var(--accent)]",
  secondary: "glass text-foreground hover:border-accent/50",
  ghost: "text-foreground hover:text-accent-2",
};

const baseClass =
  "relative inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300";

export default function MagneticButton({
  children,
  className,
  variant = "primary",
  as = "a",
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * 0.35, y: y * 0.35 });
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
  }

  const motionProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: offset.x, y: offset.y },
    transition: { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.5 },
    className: cn(baseClass, variants[variant], className),
  };

  if (as === "button") {
    return (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <motion.button ref={ref} {...motionProps} {...(props as any)}>
        {children}
      </motion.button>
    );
  }

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <motion.a ref={ref} {...motionProps} {...(props as any)}>
      {children}
    </motion.a>
  );
}
