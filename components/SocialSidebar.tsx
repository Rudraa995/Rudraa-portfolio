"use client";

import { Mail } from "lucide-react";
import type { ComponentType } from "react";
import Magnet from "@/components/ui/Magnet";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { socials, type SocialId } from "@/data/socials";

const icons: Record<SocialId, ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
};

export function SocialSidebar() {
  return (
    <aside
      className="fixed bottom-0 left-5 z-40 hidden flex-col items-center gap-3 xl:flex"
      aria-label="Social links"
    >
      {socials.map((social) => {
        const Icon = icons[social.id];
        return (
          <Magnet
            key={social.id}
            padding={14}
            magnetStrength={0.35}
            maxOffset={7}
            scale={1.08}
            wrapperClassName="block"
          >
            <a
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noopener noreferrer" : undefined}
              aria-label={social.label}
              title={social.label}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-transparent text-muted transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
            >
              <Icon className="h-[17px] w-[17px]" />
            </a>
          </Magnet>
        );
      })}
      <span className="mt-1 h-20 w-px bg-gradient-to-b from-brand-400/60 to-transparent" aria-hidden="true" />
    </aside>
  );
}
