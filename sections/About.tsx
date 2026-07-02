"use client";

import { motion } from "framer-motion";
import {
  IconBrandReact,
  IconBrandNextjs,
  IconBrandTailwind,
  IconBrandRedux,
} from "@tabler/icons-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import { BIO, SITE } from "@/constants/data";

const orbitIcons = [
  { Icon: IconBrandReact, angle: 0, color: "#61dafb" },
  { Icon: IconBrandNextjs, angle: 90, color: "#ffffff" },
  { Icon: IconBrandTailwind, angle: 180, color: "#38bdf8" },
  { Icon: IconBrandRedux, angle: 270, color: "#764abc" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="About Me"
          title="The developer behind the code"
          description="A quick look at my story, what drives me, and what I bring to a team."
        />

        <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <RevealOnScroll className="mx-auto flex items-center justify-center">
            <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
              <div className="absolute inset-0 animate-glow rounded-full bg-[conic-gradient(from_90deg,var(--accent),var(--accent-2),var(--accent-3),var(--accent))] opacity-30 blur-2xl" />
              <div className="absolute inset-4 rounded-full border border-border" />
              <div className="absolute inset-10 rounded-full border border-dashed border-border" />

              <div className="glass relative flex h-44 w-44 items-center justify-center rounded-full text-4xl font-bold font-display text-gradient sm:h-52 sm:w-52">
                LY
              </div>

              {orbitIcons.map(({ Icon, angle, color }, i) => (
                <motion.div
                  key={i}
                  className="absolute left-1/2 top-1/2 h-11 w-11"
                  style={{ marginLeft: -22, marginTop: -22 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear", delay: i * -4.5 }}
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    style={{
                      transform: `rotate(${angle}deg) translate(140px) rotate(-${angle}deg)`,
                    }}
                  >
                    <div className="glass flex h-11 w-11 items-center justify-center rounded-full shadow-lg">
                      <Icon size={20} color={color} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </RevealOnScroll>

          <div className="flex flex-col gap-10">
            <RevealOnScroll>
              <p className="text-balance text-lg leading-relaxed text-muted">
                {BIO.summary}
              </p>
            </RevealOnScroll>

            <div className="flex flex-col gap-6">
              <RevealOnScroll>
                <h3 className="font-display text-xl font-semibold">My Journey</h3>
              </RevealOnScroll>
              <div className="relative flex flex-col gap-6 border-l border-border pl-6">
                {BIO.journey.map((step, i) => (
                  <RevealOnScroll key={i} delay={i * 0.1} className="relative">
                    <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-2 shadow-[0_0_10px_var(--accent-2)]" />
                    <p className="text-sm leading-relaxed text-muted sm:text-base">{step}</p>
                  </RevealOnScroll>
                ))}
              </div>
            </div>

            <RevealOnScroll>
              <GlassCard tilt={false} className="!p-6">
                <h3 className="mb-4 font-display text-xl font-semibold">
                  What makes me unique
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {BIO.strengths.map((s) => (
                    <div key={s} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent to-accent-2" />
                      <span className="text-sm text-muted">{s}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </RevealOnScroll>

            <RevealOnScroll className="text-sm text-muted">
              Based in {SITE.location} — open to remote and on-site opportunities.
            </RevealOnScroll>
          </div>
        </div>
      </Container>
    </section>
  );
}
