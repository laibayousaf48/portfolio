"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { SKILL_GROUPS } from "@/constants/data";
import { getIcon } from "@/lib/icons";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[500px] bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(124,92,255,0.08),transparent)]" />
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Skills & Competencies"
          title="Tools I use to bring ideas to life"
          description="A grouped snapshot of my technical toolkit — from core frontend fundamentals to state management and deployment."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, gi) => {
            const Icon = getIcon(group.icon);
            return (
              <RevealOnScroll key={group.category} delay={(gi % 3) * 0.08}>
                <GlassCard className="h-full">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent-2">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display text-lg font-semibold">{group.category}</h3>
                  </div>
                  <div className="flex flex-col gap-4">
                    {group.items.map((skill, i) => (
                      <div key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="text-foreground/90">{skill.name}</span>
                          <span className="text-xs text-muted">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </RevealOnScroll>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
