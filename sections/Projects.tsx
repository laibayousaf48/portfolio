"use client";

import { motion } from "framer-motion";
import { IconCheck, IconBulb, IconRocket, IconArrowUpRight } from "@tabler/icons-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { PROJECTS } from "@/constants/data";

function ProjectVisual({ gradient, index }: { gradient: [string, string]; index: number }) {
  return (
    <div
      className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-t-2xl sm:h-full sm:w-56 sm:rounded-l-2xl sm:rounded-tr-none"
      style={{
        background: `linear-gradient(135deg, ${gradient[0]}22, ${gradient[1]}22)`,
      }}
    >
      <div className="grid-bg absolute inset-0 opacity-40" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="absolute h-32 w-32 rounded-3xl border border-white/10"
        style={{ background: `linear-gradient(135deg, ${gradient[0]}33, transparent)` }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute h-20 w-20 rounded-full border border-white/10"
        style={{ background: `linear-gradient(135deg, transparent, ${gradient[1]}33)` }}
      />
      <span
        className="relative font-display text-5xl font-bold opacity-90"
        style={{
          background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        0{index + 1}
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Real products I've helped design, build, and ship — from HR portals to live-streaming platforms."
        />

        <div className="flex flex-col gap-10">
          {PROJECTS.map((project, i) => {
            const CardTag = project.link ? "a" : "div";
            return (
              <RevealOnScroll key={project.title} delay={i * 0.06}>
                <CardTag
                  {...(project.link
                    ? { href: project.link, target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white/[0.03] transition-colors hover:border-accent/40 sm:flex-row"
                >
                  <ProjectVisual gradient={project.gradient} index={i} />

                  <div className="flex-1 p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl font-semibold sm:text-2xl">
                        {project.title}
                      </h3>
                      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all group-hover:rotate-45 group-hover:border-accent/50 group-hover:text-accent-2">
                        <IconArrowUpRight size={16} />
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                          Key Features
                        </p>
                        <ul className="flex flex-col gap-1.5">
                          {project.features.map((f) => (
                            <li key={f} className="flex items-start gap-2 text-sm text-muted">
                              <IconCheck size={15} className="mt-0.5 shrink-0 text-accent-2" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-col gap-4">
                        <div>
                          <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                            <IconBulb size={14} className="text-accent-3" /> Challenge
                          </p>
                          <p className="text-sm leading-relaxed text-muted">{project.challenge}</p>
                        </div>
                        <div>
                          <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                            <IconRocket size={14} className="text-accent-2" /> Outcome
                          </p>
                          <p className="text-sm leading-relaxed text-muted">{project.outcome}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-border bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardTag>
              </RevealOnScroll>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
