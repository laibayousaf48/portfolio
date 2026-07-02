"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { TECH_STACK } from "@/constants/data";
import { getIcon } from "@/lib/icons";

function Marquee({ reverse = false }: { reverse?: boolean }) {
  const items = [...TECH_STACK, ...TECH_STACK];
  return (
    <div className="relative flex overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className="flex shrink-0 items-center gap-4 animate-marquee"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {items.map((tech, i) => {
          const Icon = getIcon(tech.icon);
          return (
            <div
              key={`${tech.name}-${i}`}
              className="glass flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium text-foreground/90"
            >
              <Icon size={20} color={tech.color} />
              {tech.name}
            </div>
          );
        })}
      </div>
      <div
        aria-hidden
        className="flex shrink-0 items-center gap-4 animate-marquee"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {items.map((tech, i) => {
          const Icon = getIcon(tech.icon);
          return (
            <div
              key={`dup-${tech.name}-${i}`}
              className="glass ml-4 flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium text-foreground/90"
            >
              <Icon size={20} color={tech.color} />
              {tech.name}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="tech-stack" className="relative overflow-hidden py-28 sm:py-36">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Technologies I work with"
          description="A living toolkit I use to design, build, and ship production-ready web applications."
        />
      </Container>
      <div className="flex flex-col gap-4">
        <Marquee />
        <Marquee reverse />
      </div>
    </section>
  );
}
