"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import type { ComponentType } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import BlurText from "@/components/ui/BlurText";
import TextType from "@/components/ui/TextType";
import { resumeUrl } from "@/data/resume";
import { heroIntro, heroRoles, siteConfig } from "@/data/site";
import { socials, type SocialId } from "@/data/socials";

const socialIcons: Record<SocialId, ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
};

const heroSocialOrder: SocialId[] = ["linkedin", "github", "mail"];

export function Hero() {
  const accent = "#e8335d";

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-start overflow-hidden pb-20 pt-36 lg:pb-24 lg:pt-48"
      aria-labelledby="hero-title"
    >
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="shell relative z-10">
        <div className="grid items-start gap-12 md:grid-cols-[1.08fr_0.92fr] md:gap-8 lg:gap-10 xl:gap-16">
          <div className="md:pl-10 lg:pl-16">
            <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-muted uppercase">
              <span className="h-px w-8 bg-accent/70" aria-hidden="true" />
              Hello! I&apos;m
            </p>

            <h1
              id="hero-title"
              className="mt-4 font-heading text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] font-semibold tracking-[-0.02em]"
            >
              {siteConfig.name}
            </h1>

            <div className="mt-5 flex min-h-[1.8rem] items-center text-base font-semibold text-foreground sm:text-lg">
              <span className="sr-only">Roles: </span>
              <TextType
                text={[...heroRoles]}
                as="span"
                typingSpeed={55}
                deletingSpeed={24}
                pauseDuration={1700}
                initialDelay={250}
                cursorStyle="bar"
                cursorColor={accent}
                textColors={[accent]}
                startOnVisible
                loop
              />
            </div>

            <BlurText
              text={heroIntro}
              animateBy="words"
              direction="top"
              delay={26}
              stepDuration={0.35}
              className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-[0.95rem]"
            />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e8335d] via-[#d63a86] to-[#a855f7] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_rgba(232,51,93,0.75)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_45px_-14px_rgba(232,51,93,0.85)]"
              >
                View My Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={resumeUrl}
                download="Rudraa_Khadela_Resume.pdf"
                className="group relative inline-flex rounded-full bg-gradient-to-r from-[#e8335d] via-[#d63a86] to-[#a855f7] p-px transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[#17111a] px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-200 group-hover:bg-[#1f1624]">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </span>
              </a>
            </div>

            <ul className="mt-6 flex items-center gap-3" aria-label="Social links">
              {heroSocialOrder.map((id) => {
                const social = socials.find((item) => item.id === id);
                if (!social) return null;
                const Icon = socialIcons[social.id];
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      aria-label={social.label}
                      title={social.label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-foreground/80 transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-white"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[340px] md:-mt-14 md:ml-auto md:mr-10 lg:mr-14">
            <div className="hero-photo-wrap">
              <div className="hero-photo-glow" aria-hidden="true" />
              <Image
                src="/profile-hero.png"
                alt="Portrait of Rudraa Khadela"
                width={840}
                height={1152}
                sizes="(max-width: 1024px) 80vw, 340px"
                className="hero-photo-image h-auto w-full object-cover"
                preload
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
