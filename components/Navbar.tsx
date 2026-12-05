"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, siteConfig } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";

const mobilePanelId = "primary-navigation-mobile";

export function Navbar() {
  const activeSection = useActiveSection();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isHome = pathname === "/";
  const activeHref = isHome
    ? `/#${activeSection}`
    : pathname.startsWith("/blog")
      ? "/#blog"
      : undefined;

  const settled = scrolled || !isHome || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        settled
          ? "border-line bg-[var(--nav-surface)]"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-[64px] items-center justify-between gap-6">
        <Link href="/#home" className="group flex shrink-0 items-center gap-3">
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-accent text-sm font-bold text-white transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-105">
            RK
            <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[14px] font-semibold tracking-tight lg:text-[16px]">
              {siteConfig.name}
            </span>
            <span className="hidden text-[10px] font-medium text-brand-300 sm:block lg:text-[11px]">
              {siteConfig.brand}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex xl:gap-8">
          {navItems.map((item) => {
            const active = activeHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`py-2 text-[14px] font-medium transition-colors duration-200 xl:text-[15px] ${
                  active
                    ? "text-foreground underline decoration-accent decoration-2 underline-offset-[6px]"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="relative -mr-1 inline-grid h-10 w-10 place-items-center rounded-md text-foreground transition-colors duration-200 hover:text-white lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls={mobilePanelId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 top-0.5 h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${
                menuOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0.5 left-0 h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${
                menuOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id={mobilePanelId}
        className={`overflow-hidden border-line bg-[var(--nav-surface)] transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          menuOpen
            ? "max-h-[30rem] border-t opacity-100"
            : "max-h-0 border-t-0 opacity-0"
        }`}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation" className="shell py-4">
          <ul className="flex flex-col">
            {navItems.map((item) => {
              const active = activeHref === item.href;
              return (
                <li key={item.href} className="border-b border-line/60 last:border-b-0">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between py-3 text-[15px] font-medium transition-colors duration-200 ${
                      active
                        ? "text-foreground underline decoration-accent decoration-2 underline-offset-[6px]"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
