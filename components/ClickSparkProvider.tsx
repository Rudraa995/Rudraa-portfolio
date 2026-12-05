"use client";

import { useEffect, useState, type ReactNode } from "react";
import ClickSpark from "@/components/ui/ClickSpark";

/**
 * Desktop-only click sparkle. Mobile and reduced-motion users get a plain
 * wrapper with no canvas work.
 */
export function ClickSparkProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    const desktop = window.matchMedia("(min-width: 1024px)");

    const update = () => setEnabled(finePointer.matches && desktop.matches && !motion.matches);
    update();

    motion.addEventListener("change", update);
    finePointer.addEventListener("change", update);
    desktop.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      finePointer.removeEventListener("change", update);
      desktop.removeEventListener("change", update);
    };
  }, []);

  if (!enabled) return <>{children}</>;

  return (
    <ClickSpark
      sparkColor={["#a3a3a3", "#d4d4d4", "#737373"]}
      sparkSize={9}
      sparkRadius={22}
      sparkCount={8}
      sparkWidth={1.6}
      duration={420}
      glow={0.8}
      layer="back"
    >
      {children}
    </ClickSpark>
  );
}
