"use client";

import Link from "@/components/localized-link";
import {
  ArrowRight, BookOpen, Calculator, Car, ChevronDown, CircleHelp, Compass, Globe, Hammer, HeartPulse, Hotel, MapPin,
  Megaphone, Menu, MessageCircle, MonitorSmartphone, RefreshCw, Rocket, Route, Scale, Search, ShieldCheck, ShoppingBag,
  Smartphone, Sofa, UserRound, X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/language-provider";
import { InstagramIcon, LinkedinIcon } from "@/components/social-icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig, whatsappUrl } from "@/config/site";
import { activeMenuKey, menuByLocale, type MenuEntry, type MenuIcon } from "@/data/menu";
import { splitLocale } from "@/i18n/config";
import { cn } from "@/lib/utils";

const icons: Record<MenuIcon, typeof Menu> = {
  monitor: MonitorSmartphone, shopping: ShoppingBag, rocket: Rocket, refresh: RefreshCw, smartphone: Smartphone,
  search: Search, pin: MapPin, megaphone: Megaphone, shield: ShieldCheck, health: HeartPulse, calc: Calculator,
  scale: Scale, hammer: Hammer, sofa: Sofa, car: Car, compass: Compass, hotel: Hotel, book: BookOpen,
  help: CircleHelp, route: Route, user: UserRound, globe: Globe,
};

const panelWidth: Record<number, string> = { 1: "w-[20rem]", 2: "w-[38rem]", 3: "w-[60rem]" };
const panelColumns: Record<number, string> = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" };

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  /** Desktop panel that is open, and the section unfolded in the phone menu. */
  const [panel, setPanel] = useState<string | null>(null);
  const [section, setSection] = useState<string | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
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
    if (!open && !panel) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      setPanel(null);
    };
    const onPress = (event: globalThis.PointerEvent) => {
      if (!(event.target as Element).closest("[data-menu]")) setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [open, panel]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const entries = menuByLocale[language];
  const activeKey = activeMenuKey(entries, pathname);

  const hoverOpen = (event: PointerEvent, key: string) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    setPanel(key);
  };
  // A short delay lets the mouse cross the gap between the button and its panel.
  const hoverClose = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setPanel(null), 180);
  };
  const closeAll = () => {
    setOpen(false);
    setPanel(null);
  };

  const pillClass = (active: boolean) =>
    cn(
      "inline-flex items-center whitespace-nowrap rounded-full px-3 py-2 text-[0.95rem] min-[1360px]:px-4.5 font-medium transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
      active
        ? "bg-[color:var(--accent)] text-white shadow-[0_8px_18px_-6px_rgba(43,47,240,0.7)]"
        : "text-[color:var(--foreground)] hover:text-[color:var(--accent)]",
    );

  const groupLinks = (entry: MenuEntry, focusable: boolean) =>
    entry.groups?.map((group) => (
      <div key={group.title}>
        <p className="px-3 text-sm font-bold text-[color:var(--accent)]">{group.title}</p>
        <ul className="mt-1.5">
          {group.links.map((link) => {
            const Icon = icons[link.icon];
            const current = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeAll}
                  tabIndex={focusable ? undefined : -1}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-[0.95rem] font-medium leading-snug text-[color:var(--foreground)] transition hover:bg-[color:var(--line)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                    current && "bg-[color:var(--line)]",
                  )}
                >
                  <Icon className="h-[1.15rem] w-[1.15rem] shrink-0 text-[color:var(--accent)]" aria-hidden="true" />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    ));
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
          onClick={closeAll}
        >
          <BrandLogo />
        </Link>

        <div className="glass-pill hidden items-center gap-1 rounded-full p-1.5 shadow-[0_10px_30px_-15px_rgba(43,47,160,0.3)] xl:flex">
          {entries.map((entry) => {
            const active = entry.key === activeKey;
            if (!entry.groups) {
              return (
                <Link key={entry.key} href={entry.href!} onClick={closeAll} aria-current={active ? "page" : undefined} className={pillClass(active)}>
                  {entry.label}
                </Link>
              );
            }
            const shown = panel === entry.key;
            const count = entry.groups.length;
            return (
              <div
                key={entry.key}
                data-menu
                onPointerEnter={(event) => hoverOpen(event, entry.key)}
                onPointerLeave={hoverClose}
                onBlur={(event) => {
                  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setPanel(null);
                }}
              >
                <button
                  type="button"
                  aria-expanded={shown}
                  aria-controls={`panel-${entry.key}`}
                  // The mouse already opens the panel on hover, so a click must not close it again.
                  onPointerUp={(event) => {
                    if (event.pointerType !== "mouse") setPanel(shown ? null : entry.key);
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    setPanel(shown ? null : entry.key);
                  }}
                  className={pillClass(active)}
                >
                  {entry.label}
                  <ChevronDown className={cn("ml-1.5 h-4 w-4 transition-transform", shown && "rotate-180")} aria-hidden="true" />
                </button>
                <div
                  id={`panel-${entry.key}`}
                  className={cn(
                    "absolute left-1/2 top-full max-w-[calc(100vw-2.5rem)] -translate-x-1/2 pt-1 transition duration-150",
                    panelWidth[count],
                    shown ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
                  )}
                >
                  <div className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface-elevated)] p-5 shadow-[0_30px_60px_-25px_rgba(12,14,54,0.55)]">
                    <div className={cn("grid gap-x-4 gap-y-6", panelColumns[count])}>{groupLinks(entry, shown)}</div>
                    {entry.help ? (
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--line)] px-3 pt-4 text-sm font-semibold">
                        <Link href={entry.href!} onClick={closeAll} className="inline-flex min-h-11 items-center gap-2 text-[color:var(--accent)] hover:underline">
                          {entry.allLabel}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-[color:var(--foreground)] hover:text-[color:var(--accent)]">
                          <MessageCircle className="h-4 w-4 text-[color:var(--accent)]" aria-hidden="true" />
                          {french ? "Vous hésitez ? Écrivez-moi sur WhatsApp" : "Not sure? Message me on WhatsApp"}
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden xl:block">
            <LanguageSwitcher />
          </div>
          <Link
            href="/devis"
            className="talk-button inline-flex min-h-11 items-center whitespace-nowrap gap-2.5 rounded-full px-4 text-sm font-semibold shadow-[0_12px_24px_-10px_rgba(12,14,54,0.6)] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:px-5 sm:text-[0.95rem]"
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
          "absolute inset-x-4 top-[calc(100%+0.5rem)] z-40 max-h-[calc(100dvh-6.5rem)] origin-top overflow-y-auto overscroll-contain rounded-3xl border border-[color:var(--glass-border)] bg-[color:var(--surface)] p-3 shadow-[0_30px_60px_-30px_rgba(12,14,54,0.55)] transition duration-200 sm:left-auto sm:right-6 sm:w-80 xl:hidden",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="flex flex-col">
          {entries.map((entry) => {
            const active = entry.key === activeKey;
            const rowClass = cn(
              "flex min-h-12 w-full items-center justify-between rounded-xl px-4 text-left text-base font-semibold transition",
              active ? "bg-[color:var(--accent)] text-white" : "text-[color:var(--foreground)] hover:bg-[color:var(--line)]",
            );
            if (!entry.groups) {
              return (
                <Link key={entry.key} href={entry.href!} onClick={closeAll} tabIndex={open ? 0 : -1} aria-current={active ? "page" : undefined} className={rowClass}>
                  {entry.label}
                </Link>
              );
            }
            const shown = section === entry.key;
            return (
              <div key={entry.key}>
                <button
                  type="button"
                  tabIndex={open ? 0 : -1}
                  aria-expanded={shown}
                  aria-controls={`section-${entry.key}`}
                  onClick={() => setSection(shown ? null : entry.key)}
                  className={rowClass}
                >
                  {entry.label}
                  <ChevronDown className={cn("h-4 w-4 transition-transform", shown && "rotate-180")} aria-hidden="true" />
                </button>
                <div id={`section-${entry.key}`} hidden={!shown} className="space-y-4 px-1 pb-3 pt-3">
                  {groupLinks(entry, open && shown)}
                  {entry.allLabel ? (
                    <Link href={entry.href!} onClick={closeAll} className="inline-flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-[color:var(--accent)]">
                      {entry.allLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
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
