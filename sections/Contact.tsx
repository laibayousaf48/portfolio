"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconMail,
  IconPhone,
  IconMapPin,
  IconBrandLinkedin,
  IconSend,
  IconCircleCheck,
  IconAlertCircle,
  IconLoader2,
} from "@tabler/icons-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import MagneticButton from "@/components/ui/MagneticButton";
import { SITE } from "@/constants/data";

const CONTACT_INFO = [
  { icon: IconMail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: IconPhone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
  { icon: IconMapPin, label: "Location", value: SITE.location, href: undefined },
  { icon: IconBrandLinkedin, label: "LinkedIn", value: "Connect on LinkedIn", href: SITE.linkedin },
];

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialForm: FormState = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.message.trim()) next.message = "Please add a short message";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    setServerError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Something went wrong. Please try again.");
      }

      setStatus("sent");
      setForm(initialForm);
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[400px] bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(34,211,238,0.1),transparent)]" />
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great"
          description="Have a project in mind or an open role? I'd love to hear from you."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <RevealOnScroll className="flex flex-col gap-4">
            {CONTACT_INFO.map((info) => (
              <GlassCard key={info.label} tilt={false} className="!p-5">
                <a
                  href={info.href}
                  target={info.href?.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-accent-2">
                    <info.icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted">{info.label}</p>
                    <p className="text-sm font-medium text-foreground">{info.value}</p>
                  </div>
                </a>
              </GlassCard>
            ))}
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <GlassCard tilt={false} className="!p-6 sm:!p-8">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-muted">
                      Name
                    </label>
                    <input
                      id="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent/60"
                    />
                    {errors.name && <p className="mt-1 text-xs text-accent-3">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-muted">
                      Email
                    </label>
                    <input
                      id="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent/60"
                    />
                    {errors.email && <p className="mt-1 text-xs text-accent-3">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-muted">
                    Subject
                  </label>
                  <input
                    id="subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Project inquiry"
                    className="w-full rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent/60"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-muted">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project..."
                    className="w-full resize-none rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent/60"
                  />
                  {errors.message && <p className="mt-1 text-xs text-accent-3">{errors.message}</p>}
                </div>

                <MagneticButton
                  as="button"
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
                >
                  {status === "sending" ? (
                    <>
                      <IconLoader2 size={17} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <IconSend size={17} /> Send Message
                    </>
                  )}
                </MagneticButton>

                <AnimatePresence>
                  {status === "sent" && (
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-accent-2"
                    >
                      <IconCircleCheck size={16} /> Message sent — thanks for reaching out! I&apos;ll get back to you soon.
                    </motion.p>
                  )}
                  {status === "error" && (
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-accent-3"
                    >
                      <IconAlertCircle size={16} /> {serverError}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </GlassCard>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
}
