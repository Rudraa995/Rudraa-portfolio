"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import type { ComponentType } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { SectionHeading } from "@/components/SectionHeading";
import { socials, type SocialId } from "@/data/socials";
import { sectionCopy, siteConfig } from "@/data/site";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";

const socialIcons: Record<SocialId, ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
};

type ApiResponse = {
  ok: boolean;
  code?: string;
  error?: string;
  mailto?: string;
};

export function Contact() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", company: "" },
  });

  const onSubmit = async (values: ContactValues) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as ApiResponse;

      if (!response.ok) {
        if (data.code === "NOT_CONFIGURED" && data.mailto) {
          toast.info("Email service not configured", {
            description: "Opening your email app with the message pre-filled.",
          });
          window.location.assign(data.mailto);
          return;
        }

        toast.error(data.error ?? "Could not send the message.");
        return;
      }

      reset();
      setSent(true);
      toast.success("Message sent", {
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      window.setTimeout(() => setSent(false), 4000);
    } catch {
      toast.error("Network error. Please email me directly at " + siteConfig.email);
    }
  };

  const inputClass = (invalid: boolean) =>
    `w-full rounded-xl border bg-[var(--input)] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent/70 focus:bg-[var(--input)] ${
      invalid ? "border-accent/70" : "border-line"
    }`;

  return (
    <section id="contact" className="section-pad relative" aria-labelledby="contact-title">
      <div className="shell">
        <div id="contact-title">
          <SectionHeading
            eyebrow={sectionCopy.contact.eyebrow}
            titleLead={sectionCopy.contact.titleLead}
            titleAccent={sectionCopy.contact.titleAccent}
            description={sectionCopy.contact.description}
          />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="surface-card card-hover group flex items-start gap-4 rounded-2xl p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand-400/25 bg-brand-600/10 text-brand-300">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Email
                </span>
                <span className="mt-1 block text-sm font-medium break-all">{siteConfig.email}</span>
              </span>
            </a>

            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand-400/25 bg-brand-600/10 text-brand-300">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
                    Location
                  </span>
                  <span className="mt-1 block text-sm font-medium">{siteConfig.location}</span>
                  <span className="mt-1 block text-xs text-muted">Open to remote opportunities</span>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-line bg-white/[0.03] p-5">
              <Sparkles className="h-5 w-5 text-brand-300" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium">Have an idea or an opportunity?</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Send a message with a little context and I&apos;ll get back to you as soon as I can.
              </p>
              <div className="mt-4 flex gap-2">
                {socials.map((social) => {
                  const Icon = socialIcons[social.id];
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      aria-label={social.label}
                      className="grid h-9 w-9 place-items-center rounded-full border border-line bg-transparent text-muted transition-colors hover:border-accent hover:bg-accent hover:text-white"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-medium text-muted">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={inputClass(Boolean(errors.name))}
                    {...register("name")}
                  />
                  {errors.name ? (
                    <p id="name-error" className="mt-1.5 text-xs text-foreground">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-medium text-muted">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="your@email.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClass(Boolean(errors.email))}
                    {...register("email")}
                  />
                  {errors.email ? (
                    <p id="email-error" className="mt-1.5 text-xs text-foreground">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-xs font-medium text-muted">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  className={inputClass(Boolean(errors.subject))}
                  {...register("subject")}
                />
                {errors.subject ? (
                  <p id="subject-error" className="mt-1.5 text-xs text-foreground">
                    {errors.subject.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-xs font-medium text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Write your message..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${inputClass(Boolean(errors.message))} resize-y`}
                  {...register("message")}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1.5 text-xs text-foreground">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="text-[0.7rem] leading-relaxed text-muted/70" aria-live="polite">
                {sent
                  ? "Message sent successfully. Thank you!"
                  : `Prefer email? Write to ${siteConfig.email}.`}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
