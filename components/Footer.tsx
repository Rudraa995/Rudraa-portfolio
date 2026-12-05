import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import type { ComponentType } from "react";
import { cacheLife } from "next/cache";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { navItems, siteConfig } from "@/data/site";
import { socials, type SocialId } from "@/data/socials";

const icons: Record<SocialId, ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
};

/** Cached so `new Date()` is allowed in the static footer under Cache Components. */
async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCopyrightYear();

  return (
    <footer className="relative border-t border-line bg-[var(--surface-alt)]">
      <div className="gradient-line absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="shell py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/#home" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-sm font-bold text-white">
                RK
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-base font-semibold">{siteConfig.name}</span>
                <span className="text-xs text-brand-300">{siteConfig.brand}</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Building intelligent AI solutions, one project at a time. Open to internships,
              collaborations and full-time opportunities.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-block text-sm font-medium text-brand-300 transition-colors hover:text-brand-200"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <nav aria-label="Footer navigation">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Explore</h2>
              <ul className="mt-4 space-y-2.5">
                {navItems.slice(0, 5).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">More</h2>
              <ul className="mt-4 space-y-2.5">
                {navItems.slice(5).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="/resume.pdf"
                    download="Rudraa_Khadela_Resume.pdf"
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    Resume PDF
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Connect</h2>
              <div className="mt-4 flex gap-2.5">
                {socials.map((social) => {
                  const Icon = icons[social.id];
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      aria-label={social.label}
                      className="grid h-10 w-10 place-items-center rounded-full border border-line bg-transparent text-muted transition-colors hover:border-accent hover:bg-accent hover:text-white"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Built with <span className="text-foreground">♥</span> &amp; code · Next.js + React Bits
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-line transition-transform duration-300 group-hover:-translate-y-1">
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
