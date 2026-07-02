"use client";

import { IconArrowUp, IconMail, IconBrandLinkedin, IconBrandGithub, IconPhone } from "@tabler/icons-react";
import { SITE, NAV_LINKS } from "@/constants/data";

const iconMap = {
  mail: IconMail,
  linkedin: IconBrandLinkedin,
  github: IconBrandGithub,
  phone: IconPhone,
};

export default function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-14 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <p className="font-display text-2xl font-bold">
              Laiba<span className="text-gradient">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Frontend Developer building fast, scalable, and delightful React &
              Next.js experiences from Lahore, Pakistan.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { icon: "mail", href: `mailto:${SITE.email}` },
                { icon: "linkedin", href: SITE.linkedin },
                { icon: "phone", href: `tel:${SITE.phone.replace(/\s/g, "")}` },
              ].map((s) => {
                const Icon = iconMap[s.icon as keyof typeof iconMap];
                return (
                  <a
                    key={s.icon}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent/50 hover:text-accent-2"
                    aria-label={s.icon}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                Navigate
              </p>
              <ul className="space-y-2">
                {NAV_LINKS.slice(0, 4).map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm text-muted transition-colors hover:text-foreground">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                More
              </p>
              <ul className="space-y-2">
                {NAV_LINKS.slice(4).map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm text-muted transition-colors hover:text-foreground">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                Contact
              </p>
              <ul className="space-y-2 text-sm text-muted">
                <li>{SITE.email}</li>
                <li>{SITE.phone}</li>
                <li>{SITE.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-all hover:-translate-y-1 hover:border-accent/50 hover:text-accent-2"
            aria-label="Back to top"
          >
            <IconArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
