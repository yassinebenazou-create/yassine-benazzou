"use client";

import Link from "@/components/localized-link";
import { ArrowRight, Menu, MessageCircle, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/language-provider";
import { NAV_UNDERLINE_COLORS } from "@/components/shared/constants";
import { InstagramIcon, LinkedinIcon } from "@/components/social-icons";
import { navLinks, siteConfig, whatsappUrl } from "@/config/site";
import { splitLocale } from "@/i18n/config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Locale-free path (`/fr/services` and `/services` both give `/services`).
  const pathname = splitLocale(usePathname() ?? "/").path;
  const { content } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 14);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const labels: Record<(typeof navLinks)[number]["key"], string> = {
    about: content.nav.about,
    projects: content.nav.projects,
    services: content.nav.services,
    process: content.nav.process,
    blog: content.nav.blog,
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        open
          ? "border-transparent bg-transparent shadow-none"
          : scrolled
          ? "border-slate-200 bg-[#ffffff]/96 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.85)] md:bg-[#ffffff]/92 md:backdrop-blur-xl"
          : "border-transparent bg-[#ffffff]/90 md:bg-[#ffffff]/70 md:backdrop-blur-md",
      )}
    >
      <nav
        className="relative z-50 mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:gap-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          className={cn("rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400", open && "invisible")}
          onClick={() => setOpen(false)}
        >
          <BrandLogo />
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link, index) => {
            const isSubActive =
              (link.key === "about" && pathname.startsWith("/a-propos")) ||
              (link.key === "services" && pathname.startsWith("/services")) ||
              (link.key === "projects" && pathname.startsWith("/realisations")) ||
              (link.key === "process" && pathname.startsWith("/process")) ||
              (link.key === "blog" && pathname.startsWith("/blog"));
            const underlineColor = NAV_UNDERLINE_COLORS[index % NAV_UNDERLINE_COLORS.length];

            return (
              <Link
                key={link.key}
                href={link.href}
                className={cn(
                  "group relative rounded-full px-4 py-2 text-sm font-medium transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                  isSubActive
                    ? "bg-slate-100 text-slate-900"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                )}
              >
                <span>{labels[link.key]}</span>
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: underlineColor }}
                  className="absolute bottom-1 left-4 right-4 h-[2px] origin-left scale-x-0 rounded-full transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </Link>
            );
          })}
        </div>

        {/* Language toggle + 1 Primary Action Button */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Link
            href="/devis"
            className="inline-flex min-h-11 items-center rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(14,165,233,0.6)] transition duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-sky-700 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {content.nav.letsTalk}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {!open ? <LanguageSwitcher /> : null}
          <button
            type="button"
            aria-label={open ? content.nav.closeMenu : content.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className={cn("grid h-12 w-12 place-items-center rounded-full border transition", open ? "border-white/30 bg-white/10 text-white hover:bg-white/20" : "border-slate-200 bg-slate-50 text-slate-900 hover:border-sky-400/50")}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div className={cn("fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0050fe] px-8 pb-8 pt-24 text-white transition duration-300 lg:hidden", open ? "visible opacity-100" : "invisible opacity-0")} aria-hidden={!open}>
        <Link href="/" onClick={() => setOpen(false)} className="mb-7" tabIndex={open ? 0 : -1}>
          <BrandLogo inverse />
        </Link>
        <div className="flex w-full max-w-sm flex-col items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.key} href={link.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="flex min-h-14 w-full items-center justify-center rounded-xl text-lg font-semibold text-white transition hover:bg-white/10">
              {labels[link.key]}
            </Link>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-4">
          <a href={siteConfig.socials.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="rounded-md text-white transition hover:text-white/70"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.7v1.9H6.8v3.2h2.8V21h3.9Z" /></svg></a>
          <a href={siteConfig.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="rounded-md text-white transition hover:text-white/70"><LinkedinIcon className="h-5 w-5" /></a>
          <a href={siteConfig.socials.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="rounded-md text-white transition hover:text-white/70"><InstagramIcon className="h-5 w-5" /></a>
          <a href={whatsappUrl()} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="rounded-md text-white transition hover:text-white/70"><MessageCircle className="h-5 w-5" /></a>
        </div>
        <Link href="/devis" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#173652] px-5 text-sm font-bold text-white shadow-lg transition hover:bg-[#102943]">
          {content.nav.letsTalk}<ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}
