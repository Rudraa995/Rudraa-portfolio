import {
  BookOpen,
  Bot,
  Camera,
  Code2,
  Cpu,
  Eye,
  Hourglass,
  Music2,
  Sparkles,
  Trophy,
} from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { about, hobbies, stats } from "@/data/site";

const statIcons = {
  code: Code2,
  hourglass: Hourglass,
  cpu: Cpu,
  trophy: Trophy,
} as const;

const hobbyIcons = {
  code: Code2,
  cpu: Cpu,
  book: BookOpen,
  camera: Camera,
  music: Music2,
} as const;

const tagIcons = [Cpu, Bot, Sparkles, Eye, Code2];

export function About() {
  return (
    <section id="about" className="section-pad relative" aria-labelledby="about-title">
      <div className="shell">
        <div id="about-title">
          <SectionHeading
            eyebrow={about.eyebrow}
            titleLead={about.titleLead}
            titleAccent={about.titleAccent}
            description={about.intro}
          />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="surface-card card-hover relative overflow-hidden rounded-3xl p-6 sm:p-9">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand-600/20 blur-3xl"
              aria-hidden="true"
            />
            <h3 className="font-heading text-xl font-semibold sm:text-2xl">
              Hello, I&apos;m <span className="text-gradient">Rudraa Khadela</span>
            </h3>

            <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-muted sm:text-base">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Interests">
              {about.tags.map((tag, index) => {
                const Icon = tagIcons[index] ?? Sparkles;
                return (
                  <li
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-muted transition-colors duration-300 hover:border-brand-400/50 hover:text-foreground"
                  >
                    <Icon className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                    {tag}
                  </li>
                );
              })}
            </ul>
          </article>

          <div className="flex flex-col gap-6">
            <div className="glass-panel relative overflow-hidden rounded-3xl px-6 py-8 sm:px-8">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />
              <ScrollReveal
                enableBlur
                baseOpacity={0.8}
                blurStrength={4}
                textClassName="!text-[clamp(1.2rem,2.2vw,1.6rem)] !font-medium !leading-[1.4] tracking-[-0.02em]"
                containerClassName="!my-0"
              >
                Turning complex problems into impactful technology.
              </ScrollReveal>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                I care about understanding the problem first, then building the simplest system
                that creates real value — with clean code and thoughtful design.
              </p>
              <div className="mt-6 flex items-center gap-3 text-xs text-muted">
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                Open to internships &amp; opportunities
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-line bg-white/[0.03] p-6 sm:p-7">
              <Cpu className="h-7 w-7 text-brand-300" aria-hidden="true" />
              <p className="mt-4 font-heading text-lg font-semibold">Currently exploring</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Agentic workflows, retrieval-augmented generation and practical deep learning —
                turning research ideas into working products.
              </p>
            </div>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = statIcons[stat.icon];
            return (
              <div
                key={stat.label}
                className="surface-card card-hover group flex flex-col items-center rounded-2xl p-5 text-center sm:p-6"
              >
                <dt className="order-2 mt-1 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-muted sm:text-xs">
                  {stat.label}
                </dt>
                <dd className="order-1 flex flex-col items-center">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-brand-400/25 bg-brand-600/10 text-brand-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="mt-3 block font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                    <CountUp to={stat.value} duration={1.8} separator="," trigger="view" />
                    <span className="text-gradient">{stat.suffix}</span>
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="mt-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">BEYOND TECHNOLOGY</span>
              <h3 className="mt-4 font-heading text-2xl font-semibold sm:text-3xl">
                My <span className="text-gradient">Hobbies &amp; Interests</span>
              </h3>
            </div>
            <p className="text-sm text-muted">Things I enjoy when I&apos;m away from the code.</p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {hobbies.map((hobby, index) => {
              const Icon = hobbyIcons[hobby.icon];
              return (
                <li
                  key={hobby.title}
                  className="group surface-card card-hover relative overflow-hidden rounded-2xl p-5"
                >
                  <span className="absolute right-4 top-3 font-heading text-3xl font-semibold text-accent/20 transition-colors group-hover:text-accent/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/[0.04] text-brand-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-heading text-base font-semibold">{hobby.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{hobby.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
