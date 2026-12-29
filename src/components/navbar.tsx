"use client";

import Link from "@/components/localized-link";
import { ArrowRight, Menu, MessageCircle, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/language-provider";
import { InstagramIcon, LinkedinIcon } from "@/components/social-icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig, whatsappUrl } from "@/config/site";
import { splitLocale } from "@/i18n/config";
import { cn } from "@/lib/utils";

type MenuItem = { key: string; href: string; label: string; match: (path: string) => boolean };

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Locale-free path (`/fr/services` and `/services` both give `/services`).
  const pathname = splitLocale(usePathname() ?? "/").path;
  const { language, content } = useLanguage();
  const french = language === "fr";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 14);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const items: MenuItem[] = [
    { key: "services", href: "/services", label: content.nav.services, match: (p) => p.startsWith("/services") },
    { key: "projects", href: "/realisations", label: content.nav.projects, match: (p) => p.startsWith("/realisations") },
    { key: "pricing", href: "/tarifs", label: french ? "Tarifs" : "Pricing", match: (p) => p.startsWith("/tarifs") },
    { key: "blog", href: "/blog", label: content.nav.blog, match: (p) => p.startsWith("/blog") },
    // The question page is written in French only, so it shows in the French menu only.
    ...(french
      ? [{ key: "questions", href: "/questions-frequentes", label: "Questions", match: (p: string) => p.startsWith("/questions-frequentes") }]
      : []),
    { key: "about", href: "/a-propos", label: content.nav.about, match: (p) => p.startsWith("/a-propos") },
    { key: "contact", href: "/contact", label: "Contact", match: (p) => p.startsWith("/contact") },
  ];
  // The button opens the quote estimator, so it says so.
  const talkLabel = french ? "Mon devis" : "Get a Quote";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300",
        scrolled || open
          ? "border-[color:var(--line)] bg-[color:var(--bg-soft)]/85 shadow-[0_10px_30px_-22px_rgba(43,47,160,0.5)] backdrop-blur-xl"
          : "border-transparent",
      )}
    >
      <nav
        className="relative z-50 mx-auto flex h-18 max-w-[88rem] items-center justify-between gap-3 px-5 sm:h-20 sm:px-6 lg:px-10"
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          className="shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          onClick={() => setOpen(false)}
        >
          <BrandLogo />
        </Link>

        <div className="glass-pill hidden items-center gap-1 rounded-full p-1.5 shadow-[0_10px_30px_-15px_rgba(43,47,160,0.3)] xl:flex">
          {items.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center whitespace-nowrap rounded-full px-4 py-2 text-[0.95rem] min-[1360px]:px-5 font-medium transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                  active
                    ? "bg-[color:var(--accent)] text-white shadow-[0_8px_18px_-6px_rgba(43,47,240,0.7)]"
                    : "text-[color:var(--foreground)] hover:text-[color:var(--accent)]",
                )}
              >
                {item.label}
                {active ? <span className="ml-2 h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" /> : null}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden xl:block">
            <LanguageSwitcher />
          </div>
          <Link
            href="/devis"
            className="talk-button inline-flex min-h-11 items-center gap-2.5 rounded-full px-4 text-sm font-semibold shadow-[0_12px_24px_-10px_rgba(12,14,54,0.6)] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:px-5 sm:text-[0.95rem]"
          >
            {talkLabel}
            <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden="true" />
          </Link>
          <ThemeToggle className="hidden sm:grid" />
          <button
            type="button"
            aria-label={open ? content.nav.closeMenu : content.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="talk-button grid h-12 w-12 place-items-center rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "absolute inset-x-4 top-[calc(100%+0.5rem)] z-40 origin-top rounded-3xl border border-[color:var(--glass-border)] bg-[color:var(--surface)] p-3 shadow-[0_30px_60px_-30px_rgba(12,14,54,0.55)] transition duration-200 sm:left-auto sm:right-6 sm:w-80 xl:hidden",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="flex flex-col">
          {items.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-semibold transition",
                  active
                    ? "bg-[color:var(--accent)] text-white"
                    : "text-[color:var(--foreground)] hover:bg-[color:var(--line)]",
                )}
              >
                {item.label}
                {active ? <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" /> : null}
              </Link>
            );
          })}
        </div>
        <div className="mt-2 border-t border-[color:var(--line)] pt-2 text-[color:var(--foreground)] sm:hidden">
          <ThemeToggle withLabel tabIndex={open ? 0 : -1} className="hover:bg-[color:var(--line)] [&_svg]:text-[color:var(--accent)]" />
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 border-t border-[color:var(--line)] px-2 pt-3">
          <LanguageSwitcher />
          <div className="flex items-center gap-3 text-[color:var(--foreground)]">
            <a href={siteConfig.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="rounded-md transition hover:text-[color:var(--accent)]"><LinkedinIcon className="h-5 w-5" /></a>
            <a href={siteConfig.socials.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="rounded-md transition hover:text-[color:var(--accent)]"><InstagramIcon className="h-5 w-5" /></a>
            <a href={whatsappUrl()} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="rounded-md transition hover:text-[color:var(--accent)]"><MessageCircle className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </header>
  );
}
