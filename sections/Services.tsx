"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { SERVICES } from "@/constants/data";
import { getIcon } from "@/lib/icons";

export default function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Services"
          title="How I can help"
          description="From a single component to a full application — here's what I bring to the table."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = getIcon(service.icon);
            return (
              <RevealOnScroll key={service.title} delay={(i % 3) * 0.08}>
                <GlassCard className="h-full">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-black shadow-[0_0_25px_-8px_var(--accent)]">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                </GlassCard>
              </RevealOnScroll>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
