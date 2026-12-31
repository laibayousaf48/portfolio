"use client";

import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";
import { IconDownload, IconArrowDown, IconSparkles } from "@tabler/icons-react";
import Container from "@/components/ui/Container";
import MagneticButton from "@/components/ui/MagneticButton";
import { SITE } from "@/constants/data";

const SceneCanvas = dynamic(() => import("@/components/three/SceneCanvas"), {
  ssr: false,
});

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      <div className="absolute inset-0 grid-bg" />
      <div className="noise absolute inset-0" />
      <div className="absolute inset-0">
        <SceneCanvas />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      <Container className="relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.span
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.04] px-4 py-1.5 text-xs font-medium tracking-wide text-accent-2"
          >
            <IconSparkles size={14} />
            Available for freelance & full-time roles
          </motion.span>

          <motion.h1
            variants={item}
            className="text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient">{SITE.name.split(" ")[0]}</span>
            <br />
            {SITE.role}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg"
          >
            {SITE.tagline}. I build reusable, high-performance React &amp; Next.js
            interfaces and integrate them seamlessly with real-world APIs.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href={SITE.resume} download variant="primary">
              <IconDownload size={18} />
              Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="secondary">
              Get In Touch
            </MagneticButton>
          </motion.div>

          <motion.div variants={item} className="mt-14 grid w-full grid-cols-3 gap-4 sm:gap-8">
            {[
              { value: "2.5+", label: "Years Experience" },
              { value: "3+", label: "Projects Delivered" },
              { value: "4", label: "Companies Collaborated" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-center text-xs text-muted sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Container>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted"
      >
        <span className="text-[11px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <IconArrowDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
