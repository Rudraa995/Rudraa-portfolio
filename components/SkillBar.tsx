"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import CountUp from "@/components/ui/CountUp";

type SkillBarProps = {
  name: string;
  level: number;
};

/** A progress row that fills and counts up the first time it enters view. */
export function SkillBar({ name, level }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5, margin: "0px 0px -10% 0px" });

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-medium text-foreground/90">{name}</span>
        <span className="font-mono text-[0.68rem] text-brand-300">
          <CountUp to={level} duration={1.5} trigger="view" suffix="%" />
        </span>
      </div>
      <div
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-label={`${name} proficiency`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={level}
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: inView ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}
