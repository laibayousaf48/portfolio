"use client";

import { motion } from "framer-motion";
import { IconBriefcase, IconMapPin, IconCalendar } from "@tabler/icons-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { EXPERIENCE } from "@/constants/data";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Experience"
          title="My professional journey"
          description="From my first freelance Next.js contract to a full-time React role — here's how I've grown."
        />

        <div className="relative mx-auto w-full max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-accent via-accent-2/60 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

          <div className="flex flex-col gap-12">
            {EXPERIENCE.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={exp.company + exp.start} className="relative">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.4, delay: 0.15 }}
                    className="absolute left-4 top-2 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-background sm:left-1/2"
                  >
                    <span
                      className={`h-3 w-3 rounded-full ${
                        exp.current
                          ? "bg-accent-2 shadow-[0_0_12px_var(--accent-2)]"
                          : "bg-accent shadow-[0_0_10px_var(--accent)]"
                      }`}
                    />
                  </motion.span>

                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`ml-12 sm:ml-0 sm:w-[calc(50%-2.5rem)] ${
                      isLeft ? "sm:mr-auto sm:pr-0" : "sm:ml-auto"
                    }`}
                  >
                    <GlassCard tilt={false} className="relative">
                      {exp.current && (
                        <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-accent-2/10 px-3 py-1 text-[11px] font-medium text-accent-2">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-2" />
                          Current
                        </span>
                      )}
                      <h3 className="font-display text-lg font-semibold sm:text-xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-accent-2">
                        <IconBriefcase size={15} /> {exp.company}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                        <span className="flex items-center gap-1">
                          <IconCalendar size={13} /> {exp.start} — {exp.end}
                        </span>
                        <span className="flex items-center gap-1">
                          <IconMapPin size={13} /> {exp.location}
                        </span>
                      </div>
                      <ul className="mt-4 flex flex-col gap-2">
                        {exp.points.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-sm leading-relaxed text-muted">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {point}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-border bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
