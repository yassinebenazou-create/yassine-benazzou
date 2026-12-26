"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "@/components/localized-link";
import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { Tilt3D } from "@/components/tilt-3d";
import { ButtonLink, Container } from "@/components/ui";
import { siteConfig, whatsappUrl } from "@/config/site";

const HomeBelowFold = dynamic(
  () => import("./home-below-fold").then((mod) => mod.HomeBelowFold),
  { ssr: true },
);

export function HomeSections() {
  return (
    <>
      <HeroSection />
      <WhatIDoSection />
      <TrustBarSection />
      <HomeBelowFold />
      <ScrollIndicator />
    </>
  );
}

function HeroSection() {
  const { content } = useLanguage();
  const h = content.hero;
  const valueIcons = [ShieldCheck, Users, TrendingUp];

  return (
    <section id="home" className="hero-section relative overflow-x-clip pt-24 sm:pt-28 lg:pt-32">
      <div className="hero-deco hero-deco-4" aria-hidden="true" />
      <div className="hero-deco hero-deco-1" aria-hidden="true" />
      <div className="hero-deco hero-deco-2" aria-hidden="true" />
      <div className="hero-deco hero-deco-3" aria-hidden="true" />

      <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-8">
          {/* Mobile: portrait first, then the message, buttons and value points. */}
          <div className="order-first mb-4 w-full lg:order-last lg:mb-0">
            <HeroVisual />
          </div>

          <div className="relative z-10 flex min-w-0 flex-col items-start pb-6 lg:pb-16">
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold text-[color:var(--foreground)]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(34,197,94,0.18)]" aria-hidden="true" />
              {h.available}
            </span>

            <p className="mt-5 text-sm font-semibold tracking-[0.01em] text-[color:var(--muted)] sm:text-base">
              {h.identity}
            </p>

            <h1 className="hero-headline mt-3 text-balance text-[2.35rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-[color:var(--foreground)] sm:text-5xl lg:text-[3.55rem]">
              {h.headlineLead} <span className="text-accent">{h.headlineAccent}</span>
            </h1>

            <p className="mt-5 max-w-[36ch] text-pretty text-xl font-bold leading-snug tracking-[-0.01em] text-[color:var(--foreground)] sm:text-[1.45rem]">
              {h.supporting}
            </p>

            <p className="mt-4 max-w-[52ch] text-pretty text-base leading-relaxed text-[color:var(--body)] sm:text-lg">
              {h.description}
            </p>

            <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/#contact"
                className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-br from-[#4a5bff] to-[#2b2ff0] px-8 text-base font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-4px_10px_-4px_rgba(12,14,92,0.5),0_16px_30px_-12px_rgba(43,47,240,0.8)] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 sm:w-auto"
              >
                {h.primaryCta}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="/realisations"
                className="glass-pill glass-3d inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full px-7 text-base font-bold text-[color:var(--foreground)] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:w-auto"
              >
                {h.secondaryCta}
              </Link>
            </div>

            <ul className="mt-9 grid w-full gap-4 sm:grid-cols-3 sm:gap-5" aria-label={h.valuesAria}>
              {h.valueTitles.map((title, index) => {
                const Icon = valueIcons[index] ?? ShieldCheck;
                return (
                  <li key={title} className="hero-value flex items-start gap-3 sm:flex-col sm:gap-2.5">
                    <span className="glass-pill grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[color:var(--accent)]" aria-hidden="true">
                      <Icon className="h-5 w-5" strokeWidth={2.2} />
                    </span>
                    <span>
                      <strong className="block text-[0.98rem] font-bold leading-tight text-[color:var(--foreground)]">{title}</strong>
                      <span className="mt-1 block text-sm leading-snug text-[color:var(--muted)]">{h.valueTexts[index]}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <StatsBar />
      </div>
    </section>
  );
}


const statGradients = (
  <defs>
    <linearGradient id="statG1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a94ff" /><stop offset="1" stopColor="#2328d9" /></linearGradient>
    <linearGradient id="statG2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b55ff" /><stop offset="1" stopColor="#151aa8" /></linearGradient>
    <linearGradient id="statShine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
  </defs>
);

const statIcons = {
  briefcase: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M12 8V6.5A1.5 1.5 0 0 1 13.5 5h5A1.5 1.5 0 0 1 20 6.5V8" fill="none" stroke="#1d22c9" strokeWidth="2.2" />
      <rect x="4" y="9.5" width="24" height="18" rx="3.5" fill="url(#statG2)" />
      <rect x="4" y="8" width="24" height="18" rx="3.5" fill="url(#statG1)" />
      <path d="M4 15.5h24" stroke="#151aa8" strokeOpacity=".45" strokeWidth="1.4" />
      <rect x="13.5" y="13.5" width="5" height="4.5" rx="1" fill="#fff" />
      <rect x="6" y="9.5" width="20" height="4" rx="2" fill="url(#statShine)" opacity=".7" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="17.2" r="12" fill="url(#statG2)" />
      <circle cx="16" cy="16" r="12" fill="url(#statG1)" />
      <path d="M10.5 16.5 14.5 20.5 22 12" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="13" cy="9.5" rx="6" ry="3" fill="url(#statShine)" opacity=".8" />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M18.5 3.5 6.5 18.5h8l-2 11 13-15.5h-8z" fill="url(#statG2)" transform="translate(.8 1.2)" />
      <path d="M18.5 3.5 6.5 18.5h8l-2 11 13-15.5h-8z" fill="url(#statG1)" />
      <path d="M17.5 6 9.5 16.5h4" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function StatsBar() {
  const { language, content } = useLanguage();
  const french = language === "fr";
  // Only facts the site can back: 13 projects are listed in src/data/projects.ts.
  const stats = [
    { icon: statIcons.briefcase, value: "13", label: french ? "Sites livrés" : "Websites delivered" },
    { icon: statIcons.check, value: "MA · FR", label: french ? "Maroc, France & international" : "Morocco, France & worldwide" },
    { icon: statIcons.bolt, value: "1:1", label: french ? "Contact direct, sans intermédiaire" : "Direct contact, no middleman" },
  ];

  return (
    <div className="glass glass-3d relative z-10 grid gap-4 rounded-[1.4rem] p-4 lg:-mt-6 sm:p-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-6 lg:pl-8">
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">{statGradients}</svg>
      <ul className="grid grid-cols-3 gap-2 sm:gap-4">
        {stats.map(({ icon, value, label }) => (
          <li key={label} className="stat-divider flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:pl-4 sm:text-left first:sm:pl-0">
            <span className="icon-3d grid h-11 w-11 shrink-0 place-items-center rounded-2xl sm:h-12 sm:w-12 [&_svg]:h-7 [&_svg]:w-7" aria-hidden="true">
              {icon}
            </span>
            <span>
              <strong className="block text-xl font-extrabold leading-tight tracking-[-0.02em] text-[color:var(--foreground)] sm:text-[1.4rem]">{value}</strong>
              <small className="block text-xs leading-snug text-[color:var(--muted)] sm:text-[0.95rem]">{label}</small>
            </span>
          </li>
        ))}
      </ul>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="glass-pill inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.95rem] font-semibold text-[color:var(--foreground)] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        <MessageCircle className="h-5 w-5 text-emerald-600" aria-hidden="true" />
        {content.hero.whatsappCta}
      </a>
    </div>
  );
}

// 3D service icons (transparent WebP), one per card.
const serviceIcons = {
  laptop: { src: "/services/laptop-3d.webp", width: 363, height: 264 },
  card: { src: "/services/card-3d.webp", width: 333, height: 270 },
  cart: { src: "/services/cart-3d.webp", width: 321, height: 309 },
  phone: { src: "/services/phone-3d.webp", width: 334, height: 310 },
};

function WhatIDoSection() {
  const { language } = useLanguage();
  const french = language === "fr";
  const problemLabel = french ? "Le problème" : "The problem";
  const benefitLabel = french ? "Ce que vous gagnez" : "What you get";
  const cards = [
    {
      icon: serviceIcons.laptop,
      href: "/services/business-website-development",
      title: french ? "Sites Web Professionnels" : "Professional Business Websites",
      problem: french
        ? "Votre entreprise est difficile à trouver ou paraît moins professionnelle en ligne qu'en réalité."
        : "Your business is hard to find, or looks less professional online than it is in real life.",
      benefit: french
        ? "Un site qui renforce votre crédibilité et explique clairement votre valeur."
        : "A website that builds credibility and clearly communicates your value.",
      cta: french ? "Créer mon site professionnel" : "Get a business website",
    },
    {
      icon: serviceIcons.phone,
      href: "/services/landing-page",
      title: french ? "Sites Qui Génèrent des Demandes" : "Lead Generation Websites",
      problem: french
        ? "Des visiteurs arrivent sur votre site, puis repartent sans vous contacter."
        : "Visitors land on your site, look around, and leave without contacting you.",
      benefit: french
        ? "Des pages pensées pour encourager appels, demandes de devis et messages."
        : "Pages designed to encourage calls, quote requests, and messages.",
      cta: french ? "Recevoir plus de demandes" : "Get more inquiries",
    },
    {
      icon: serviceIcons.cart,
      href: "/services/ecommerce",
      title: french ? "Solutions E-commerce" : "E-commerce Solutions",
      problem: french
        ? "Vendre par messages et par téléphone prend du temps et limite le nombre de clients servis."
        : "Selling through messages and phone calls takes time and limits how many customers you can serve.",
      benefit: french
        ? "Une boutique en ligne où vos clients découvrent et commandent facilement."
        : "An online store where customers browse your products and order easily.",
      cta: french ? "Vendre en ligne" : "Start selling online",
    },
    {
      icon: serviceIcons.card,
      href: "/devis",
      title: french ? "Solutions Sur Mesure & Automatisation" : "Custom Digital Solutions & Automation",
      problem: french
        ? "Votre équipe perd du temps sur des tâches répétitives et des demandes qui reviennent."
        : "Your team loses hours on repetitive tasks and the same requests, again and again.",
      benefit: french
        ? "Des outils et intégrations pratiques qui simplifient votre quotidien."
        : "Practical tools and integrations that simplify your daily workflow.",
      cta: french ? "Parler d'un outil sur mesure" : "Discuss a custom tool",
    },
  ];

  return (
    <section id="services" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold text-[color:var(--foreground)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" aria-hidden="true" />
              {french ? "Comment je peux vous aider" : "How I Can Help"}
            </span>
            <h2 className="mt-3 text-balance text-[2.2rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-[color:var(--foreground)] sm:text-5xl">
              {french ? (
                <>Des solutions pour les <span className="text-accent">vrais besoins</span> de votre entreprise</>
              ) : (
                <>Solutions for <span className="text-accent">real business needs</span></>
              )}
            </h2>
            <p className="mt-4 max-w-[58ch] text-lg leading-snug text-[color:var(--body)]">
              {french
                ? "Création de site web, génération de demandes, e-commerce ou outils sur mesure : chaque projet part d'un besoin concret de votre activité, pas d'une technologie."
                : "Every project starts with a business problem, not a technology. Here is how I help businesses like yours."}
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5 self-start rounded-full border-[1.5px] border-[color:var(--foreground)] px-6 text-[0.95rem] font-semibold text-[color:var(--foreground)] transition hover:-translate-y-0.5 hover:bg-[color:var(--pill)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:self-end"
          >
            {french ? "Voir tous les services" : "Explore All Services"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.05} className="h-full">
              <Tilt3D max={10}>
                <Link
                  href={card.href}
                  className="service-card glass glass-3d group relative flex h-full flex-col rounded-3xl p-5 pb-6 transition duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <span className="service-ill" data-depth style={{ ["--d" as string]: 46 }}>
                    <Image src={card.icon.src} alt="" width={card.icon.width} height={card.icon.height} sizes="160px" className="service-icon-img" />
                  </span>
                  <h3 className="mt-3 text-lg font-bold leading-snug tracking-[-0.01em] text-[color:var(--foreground)]">{card.title}</h3>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--muted)]">{problemLabel}</p>
                  <p className="mt-1 text-[0.95rem] leading-snug text-[color:var(--body)]">{card.problem}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--accent)]">{benefitLabel}</p>
                  <p className="mt-1 text-[0.95rem] font-medium leading-snug text-[color:var(--foreground)]">{card.benefit}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[0.95rem] font-bold text-[color:var(--accent)]">
                    {card.cta}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Desktop-only mouse + progress rail on the right edge, as in the design. */
function ScrollIndicator() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-[10%] flex-col items-center gap-1.5 text-xs font-semibold text-[color:var(--foreground)] 2xl:flex" aria-hidden="true">
      <span className="scroll-mouse" />
      <span>Scroll</span>
      <span className="scroll-track mt-5" style={{ ["--scroll-progress" as string]: `${progress * 92}%` }} />
    </div>
  );
}

function TrustBarSection() {
  const { language, content } = useLanguage();
  const t = content.trustBar;
  const french = language === "fr";
  const clients = [
    { name: french ? "Agadir Quad" : "Agadir Quad", href: undefined, logo: undefined },
    { name: "Atlas Quad", href: "/realisations/atlasquad", logo: "/client-logos/atlas-quad.webp" },
    { name: "Customcar", href: "/realisations/customcar", logo: "/client-logos/customcar.webp" },
    { name: "Gosto Store", href: "/realisations/gostostore", logo: "/client-logos/gosto-store.webp" },
    { name: french ? "Montblanc Dental" : "Montblanc Dental", href: "/realisations/montblanc-dental-center", logo: "/client-logos/montblanc-dental-center.webp" },
    { name: "Zayna Pure", href: "/realisations/zayna-pure", logo: "/client-logos/zayna-pure.jpg" },
    { name: "Lux Time Cars", href: "/realisations/lux-time-cars", logo: "/client-logos/lux-time-cars.jpg" },
    { name: "HD", href: undefined, logo: "/client-logos/hd-monogram.jpg" },
  ];

  return (
    <section id="client-projects" aria-label={french ? "PROJETS LIVR\u00c9S & VILLES ACCOMPAGN\u00c9ES" : t.label} className="bg-white py-12 sm:py-14 lg:py-16">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-sm">
              {french ? "PROJETS LIVR\u00c9S & VILLES ACCOMPAGN\u00c9ES" : "PROJECTS DELIVERED & CITIES SERVED"}
            </p>
            <h2 className="mt-2 text-lg font-bold leading-snug text-[#173652] sm:text-xl lg:text-2xl">
              {french
                ? "Casablanca, Agadir, El Jadida, Maroc & international"
                : "Casablanca, Agadir, El Jadida, Morocco & worldwide"}
              <span className="whitespace-nowrap">
                {" \u00b7 "}
                <span className="text-[#2b2ff0]">{french ? "Maroc / France" : "Morocco / France"}</span>
              </span>
            </h2>
          </div>

          <a
            href={siteConfig.socials.googleReview}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#93C5FD] bg-[#EFF6FF] px-5 text-sm font-semibold text-[#1D4ED8] transition hover:bg-[#DBEAFE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-2"
          >
            <span aria-hidden="true" className="text-base leading-none">{"\u2605"}</span>
            <span>{t.reviewsCta}</span>
          </a>
        </div>

        <div className="client-marquee-viewport mt-10 sm:mt-12" aria-label={french ? "Logos des projets accompagnés" : "Client project logos"}>
          <div className="client-marquee-track">
            {[false, true].map((isDuplicate, setIndex) => (
              <div key={setIndex} className="client-marquee-group" aria-hidden={isDuplicate}>
                {clients.map((client) => {
                  const brand = (
                    <>
                      {client.logo ? (
                        <span className={`flex h-[68px] w-24 items-center justify-center ${client.name === "Lux Time Cars" ? "rounded-md bg-zinc-900 p-1" : ""}`}>
                          <Image src={client.logo} alt="" width={96} height={68} style={{ width: "auto", height: "auto" }} className="max-h-16 max-w-full object-contain transition-transform duration-300 group-hover:scale-105" />
                        </span>
                      ) : (
                        <svg aria-hidden="true" viewBox="0 0 96 96" fill="none" className="h-16 w-16 text-[#0EA5E9] transition-transform duration-300 group-hover:scale-105">
                          <circle cx="71" cy="22" r="8" fill="#93C5FD" />
                          <path d="M8 55 29 29l15 18 12-14 27 31H8Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
                          <path d="m20 52 9-11 8 9m16 2 3-4 8 9" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
                          <circle cx="30" cy="69" r="8" stroke="#173652" strokeWidth="3.5" />
                          <circle cx="68" cy="69" r="8" stroke="#173652" strokeWidth="3.5" />
                          <path d="m30 69 12-16 14 16H30Zm12-16h13l7 7m-19-7-4-7h-8" stroke="#173652" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      <span className="mt-3 text-center text-sm font-bold text-[#173652] sm:text-base">{client.name}</span>
                    </>
                  );

                  const itemClass = "group client-marquee-item flex min-h-32 flex-col items-center justify-center text-center transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-4";

                  return client.href ? (
                    <Link key={client.name} href={client.href} className={itemClass} tabIndex={isDuplicate ? -1 : undefined}>
                      {brand}
                    </Link>
                  ) : (
                    <div key={client.name} className={itemClass}>
                      {brand}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
export function FinalCta() {
  const { content } = useLanguage();
  const c = content.contact;

  return (
    <section className="cv-auto border-t border-slate-200 bg-[#ffffff] py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="studio-card rounded-[28px] p-8 sm:p-12 lg:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-medium text-sky-600">
                {c.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-[-0.03em] text-slate-900 sm:text-4xl">
                {c.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                {c.subtitle}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ButtonLink href="/#contact" variant="primary" className="w-full">
                {content.nav.letsTalk}
              </ButtonLink>
              <ButtonLink
                href={whatsappUrl()}
                variant="secondary"
                external
                className="w-full"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
