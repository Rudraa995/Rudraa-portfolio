"use client";

import LogoLoop, { type LogoItem } from "@/components/ui/LogoLoop";
import { marqueeSkills } from "@/data/skills";

const logos: LogoItem[] = marqueeSkills.map((name) => ({
  node: <span className="logo-chip">{name}</span>,
  ariaLabel: name,
  title: name,
}));

/** Infinite, pause-on-hover technology marquee (React Bits LogoLoop). */
export function SkillsMarquee() {
  return (
    <div className="relative border-y border-line bg-white/[0.015] py-5">
      <LogoLoop
        logos={logos}
        speed={55}
        direction="left"
        logoHeight={34}
        gap={14}
        pauseOnHover
        hoverSpeed={12}
        intro={false}
        fadeOut
        fadeOutWidth={0.08}
        scaleOnHover
        ariaLabel="Technology stack"
        className="[--logo-loop-gap:14px]"
      />
    </div>
  );
}
