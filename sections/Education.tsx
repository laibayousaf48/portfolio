"use client";

import { IconSchool, IconCertificate, IconTrophy } from "@tabler/icons-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { EDUCATION, CERTIFICATIONS, ACHIEVEMENTS } from "@/constants/data";
import { getIcon } from "@/lib/icons";

export default function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Education & Achievements"
          title="Foundations & milestones"
          description="My academic background, certifications, and the wins I'm proudest of."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <RevealOnScroll className="flex flex-col gap-6">
            <GlassCard tilt={false}>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <IconSchool size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold">Education</h3>
              </div>
              <div className="flex flex-col gap-5">
                {EDUCATION.map((ed) => (
                  <div key={ed.degree} className="border-l-2 border-border pl-4">
                    <p className="font-medium text-foreground">{ed.degree}</p>
                    <p className="text-sm text-muted">{ed.school}</p>
                    <p className="mt-1 text-xs text-muted">
                      {ed.start} — {ed.end}
                      {ed.detail ? ` · ${ed.detail}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard tilt={false}>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-2/10 text-accent-2">
                  <IconCertificate size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold">Certifications</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {CERTIFICATIONS.map((c) => (
                  <span
                    key={c.title}
                    className="rounded-full border border-border bg-white/[0.03] px-4 py-2 text-sm text-muted"
                  >
                    {c.title}
                  </span>
                ))}
              </div>
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <GlassCard tilt={false} className="h-full">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-3/10 text-accent-3">
                  <IconTrophy size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold">Achievements</h3>
              </div>
              <div className="flex flex-col gap-5">
                {ACHIEVEMENTS.map((a) => {
                  const Icon = getIcon(a.icon);
                  return (
                    <div key={a.title} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-accent-2">
                        <Icon size={17} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{a.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted">{a.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
}
