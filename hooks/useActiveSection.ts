"use client";

import { useEffect, useState } from "react";
import type { SectionId } from "@/data/site";

const SECTION_IDS: SectionId[] = [
  "home",
  "about",
  "projects",
  "skills",
  "resume",
  "blog",
  "contact",
];

/**
 * Lightweight scroll spy. A section becomes active once its top passes
 * ~35% of the viewport, which tracks reading position better than raw
 * intersection ratios for tall sections.
 */
export function useActiveSection() {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current: SectionId = "home";

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.offsetTop <= marker) current = id;
      }

      if (window.scrollY < 80) current = "home";
      setActive((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}
