"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "@/components/localized-link";
import { useEffect, useState } from "react";
import { ArrowRight, Briefcase, CircleCheckBig, MessageCircle, Play, Zap } from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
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
  const { language, content } = useLanguage();
  const french = language === "fr";
  const h = content.hero;

  return (
    <section id="home" className="hero-section relative overflow-x-clip pt-24 sm:pt-28 lg:pt-32">
      <div className="hero-deco hero-deco-4" aria-hidden="true" />
      <div className="hero-deco hero-deco-1" aria-hidden="true" />
      <div className="hero-deco hero-deco-2" aria-hidden="true" />
      <div className="hero-deco hero-deco-3" aria-hidden="true" />

      <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end lg:gap-6">
          {/* Mobile: portrait first, then name, buttons and text (reference layout). */}
          <div className="order-first mb-4 w-full lg:order-last lg:mb-0">
            <HeroVisual />
          </div>

          <div className="relative z-10 flex min-w-0 flex-col items-start pb-6 lg:pb-14">
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold text-[color:var(--foreground)]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(34,197,94,0.18)]" aria-hidden="true" />
              {h.available}
            </span>

            <h1 className="mt-4 text-[color:var(--foreground)]">
              <span className="hero-name block">
                <span>Yassine</span>
                <span className="relative w-max text-accent">
                  Benazzou
                  <svg className="hero-scribble" viewBox="0 0 220 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                    <path d="M4 24C60 14 140 8 216 6M60 26c30-8 70-14 120-16-20 4-34 9-46 14 25-4 50-6 82-6" />
                  </svg>
                </span>
              </span>
              <span className="mt-9 block text-[1.7rem] font-extrabold leading-tight tracking-[-0.03em] sm:mt-10 sm:text-4xl lg:text-[2.6rem]">
                {french ? (
                  <>Développeur <span className="text-accent">Web Freelance</span></>
                ) : (
                  <>Freelance <span className="text-accent">Web Developer</span></>
                )}
              </span>
            </h1>

            <div className="mt-7 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 lg:order-2 lg:mt-8">
              <Link
                href="/realisations"
                className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-br from-[#4a5bff] to-[#2b2ff0] px-8 text-base font-bold text-white shadow-[0_16px_30px_-12px_rgba(43,47,240,0.75)] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 sm:w-auto"
              >
                {french ? "Voir Mon Portfolio" : "View My Portfolio"}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="/devis"
                className="glass-pill inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full py-1.5 pl-1.5 pr-7 text-base font-bold text-[color:var(--foreground)] transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:w-auto sm:justify-start"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-[color:var(--foreground)]" aria-hidden="true">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
                {h.primaryCta}
              </Link>
            </div>

            <p className="mt-7 max-w-[34ch] text-pretty text-lg leading-snug text-[color:var(--body)] sm:text-xl lg:order-1 lg:mt-5">
              {french
                ? "Je crée des sites web modernes, rapides et évolutifs qui transforment vos idées en vrais résultats business."
                : "I build modern, fast and scalable websites that turn ideas into real business results."}
            </p>
          </div>
        </div>

        <StatsBar />
      </div>
    </section>
  );
}

const techStack = [
  {
    name: "Next.js",
    svg: (
      <svg viewBox="0 0 36 36" role="img" aria-label="Next.js"><circle cx="18" cy="18" r="17" fill="#000" /><path d="M12.5 11v14h2.2V14.6L24 26.8l1.7-1.2L14.4 11z" fill="#fff" /><path d="M22 11h2.2v9.5L22 17.6z" fill="#fff" /></svg>
    ),
  },
  {
    name: "React",
    svg: (
      <svg viewBox="0 0 36 36" role="img" aria-label="React" fill="none" stroke="#38bdf8" strokeWidth="1.8"><ellipse cx="18" cy="18" rx="15" ry="6" /><ellipse cx="18" cy="18" rx="15" ry="6" transform="rotate(60 18 18)" /><ellipse cx="18" cy="18" rx="15" ry="6" transform="rotate(120 18 18)" /><circle cx="18" cy="18" r="2.6" fill="#38bdf8" stroke="none" /></svg>
    ),
  },
  {
    name: "Tailwind CSS",
    svg: (
      <svg viewBox="0 0 36 36" role="img" aria-label="Tailwind CSS" fill="#06b6d4"><path d="M18 9c-4.4 0-7.2 2.2-8.3 6.6 1.7-2.2 3.6-3 5.8-2.5 1.3.3 2.2 1.2 3.2 2.3 1.6 1.7 3.5 3.6 7.6 3.6 4.4 0 7.2-2.2 8.3-6.6-1.7 2.2-3.6 3-5.8 2.5-1.3-.3-2.2-1.2-3.2-2.3C24 10.9 22.1 9 18 9zM9.7 18.4c-4.4 0-7.2 2.2-8.3 6.6 1.7-2.2 3.6-3 5.8-2.5 1.3.3 2.2 1.2 3.2 2.3 1.6 1.7 3.5 3.6 7.6 3.6 4.4 0 7.2-2.2 8.3-6.6-1.7 2.2-3.6 3-5.8 2.5-1.3-.3-2.2-1.2-3.2-2.3-1.6-1.7-3.5-3.6-7.6-3.6z" /></svg>
    ),
  },
  {
    name: "Laravel",
    svg: (
      <svg viewBox="0 0 40 36" role="img" aria-label="Laravel" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 8.5 9.5 5.5 15 8.5v14l9.5 5.5" /><path d="M4 8.5v15l11 6.3 11-6.3v-6l-11 6.3" /><path d="M15 22.5 26 16.2l5.5 3.2v6L26 28.5M26 16.2V10l5.5-3.2L37 10" /><path d="M4 8.5l5.5 3.2L15 8.5M9.5 11.7v15" /><path d="M26 10l5.5 3.2V19" /></svg>
    ),
  },
  {
    name: "Node.js",
    svg: (
      <svg viewBox="0 0 36 36" role="img" aria-label="Node.js"><path d="M18 2.5 31.5 10.3v15.4L18 33.5 4.5 25.7V10.3z" fill="none" stroke="#22a352" strokeWidth="2" /><text x="18" y="23" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="11" fontWeight="700" fill="#22a352">JS</text></svg>
    ),
  },
  {
    name: "MongoDB",
    svg: (
      <svg viewBox="0 0 36 36" role="img" aria-label="MongoDB"><path d="M18 2c3.5 4.6 8.2 9.5 8.2 16.3 0 6.3-4 9.8-7.2 11.3L18.6 34h-1.2l-.4-4.4c-3.2-1.5-7.2-5-7.2-11.3C9.8 11.5 14.5 6.6 18 2z" fill="#16a34a" /><path d="M18 6v26" stroke="#86efac" strokeWidth="1" /></svg>
    ),
  },
];

function StatsBar() {
  const { language } = useLanguage();
  const french = language === "fr";
  const stats = [
    { icon: Briefcase, value: "2+", label: french ? "Ans d'expérience" : "Years Experience" },
    { icon: CircleCheckBig, value: "10+", label: french ? "Projets réalisés" : "Projects Completed" },
    { icon: Zap, value: "100%", label: french ? "Clients satisfaits" : "Client Satisfaction" },
  ];

  return (
    <div className="glass relative z-10 grid gap-4 rounded-[1.4rem] p-4 lg:-mt-10 sm:p-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-6 lg:pl-8">
      <ul className="grid grid-cols-3 gap-2 sm:gap-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <li key={label} className="stat-divider flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:pl-4 sm:text-left first:sm:pl-0">
            <span className="glass-pill grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-[color:var(--accent)] sm:h-12 sm:w-12" aria-hidden="true">
              <Icon className="h-6 w-6" strokeWidth={2.2} />
            </span>
            <span>
              <strong className="block text-xl font-extrabold leading-tight tracking-[-0.02em] text-[color:var(--foreground)] sm:text-[1.4rem]">{value}</strong>
              <small className="block text-xs leading-snug text-[color:var(--muted)] sm:text-[0.95rem]">{label}</small>
            </span>
          </li>
        ))}
      </ul>
      <ul
        className="glass-pill flex flex-wrap items-center justify-center gap-4 rounded-full px-5 py-2.5 sm:gap-6 sm:px-7"
        aria-label={french ? "Technologies utilisées" : "Technologies I use"}
      >
        {techStack.map((tech) => (
          <li key={tech.name} title={tech.name} className="h-8 w-8 sm:h-9 sm:w-9 [&_svg]:h-full [&_svg]:w-full">
            {tech.svg}
          </li>
        ))}
      </ul>
    </div>
  );
}

const serviceGradients = (
  <defs>
    <linearGradient id="svcG1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7b86ff" /><stop offset="1" stopColor="#2328d9" /></linearGradient>
    <linearGradient id="svcG2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef0ff" /><stop offset="1" stopColor="#a7aeff" /></linearGradient>
    <linearGradient id="svcG3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1b1f7a" /><stop offset="1" stopColor="#4b55ff" /></linearGradient>
    <radialGradient id="svcG4" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#9aa3ff" /><stop offset=".6" stopColor="#3b44f5" /><stop offset="1" stopColor="#2328d9" /></radialGradient>
  </defs>
);

const serviceIllustrations = {
  laptop: (
    <svg viewBox="0 0 160 120" aria-hidden="true"><ellipse cx="80" cy="108" rx="60" ry="8" fill="#2b2ff0" opacity=".15" /><path d="M48 14 128 6l-2 66-80 10z" fill="url(#svcG1)" /><path d="M54 20l68-7-1.6 54-68 8.4z" fill="url(#svcG3)" /><path d="M60 22l20-2-14 50-8 1z" fill="#fff" opacity=".12" /><path d="M14 88l32-6 80-10 22 10-96 20z" fill="url(#svcG2)" /><path d="M52 102l96-20v4l-96 20z" fill="#7b86ff" /></svg>
  ),
  phone: (
    <svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="110" rx="40" ry="7" fill="#2b2ff0" opacity=".15" /><circle cx="34" cy="92" r="14" fill="#fff" opacity=".85" /><circle cx="88" cy="90" r="16" fill="#fff" opacity=".85" /><rect x="40" y="6" width="42" height="96" rx="9" transform="rotate(12 61 54)" fill="url(#svcG1)" /><rect x="44" y="11" width="34" height="86" rx="6" transform="rotate(12 61 54)" fill="url(#svcG3)" /><rect x="56" y="12" width="12" height="3" rx="1.5" transform="rotate(12 61 54)" fill="#0c0e36" /></svg>
  ),
  rocket: (
    <svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="54" cy="104" rx="36" ry="10" fill="#fff" opacity=".9" /><ellipse cx="70" cy="100" rx="26" ry="9" fill="#fff" opacity=".8" /><g transform="rotate(35 62 55)"><path d="M62 6c14 12 18 34 14 60H48C44 40 48 18 62 6z" fill="url(#svcG2)" /><path d="M62 6c8 7 13 18 14 32H48c1-14 6-25 14-32z" fill="url(#svcG1)" /><circle cx="62" cy="44" r="7" fill="url(#svcG3)" stroke="#fff" strokeWidth="2" /><path d="M48 52 36 70l14-2zM76 52l12 18-14-2z" fill="url(#svcG1)" /><path d="M52 66h20l-4 12h-12z" fill="#3b44f5" /><path d="M56 78h12l-6 14z" fill="#9aa3ff" /></g></svg>
  ),
  cloud: (
    <svg viewBox="0 0 150 120" aria-hidden="true"><ellipse cx="75" cy="108" rx="54" ry="7" fill="#2b2ff0" opacity=".15" /><path d="M36 96c-16 0-26-11-26-24s10-23 24-23c2-20 18-34 38-34 17 0 31 10 36 26 16 0 28 12 28 28s-12 27-28 27z" fill="url(#svcG4)" /><path d="M40 52c4-16 16-26 32-27" stroke="#fff" strokeOpacity=".6" strokeWidth="4" fill="none" strokeLinecap="round" /></svg>
  ),
};

function WhatIDoSection() {
  const { language } = useLanguage();
  const french = language === "fr";
  const cards = [
    {
      ill: serviceIllustrations.laptop,
      href: "/services/business-website-development",
      title: french ? "Développement Web" : "Web Development",
      text: french ? "Applications web modernes et performantes." : "Modern & performant web applications.",
    },
    {
      ill: serviceIllustrations.phone,
      href: "/services/website-redesign",
      title: french ? "Web Design" : "Web Design",
      text: french ? "Des interfaces belles et faciles à utiliser." : "Stunning and user-friendly interfaces.",
    },
    {
      ill: serviceIllustrations.rocket,
      href: "/services/maintenance-seo",
      title: "SEO & Performance",
      text: french ? "Soyez trouvé et grandissez plus vite." : "Get found and grow faster.",
    },
    {
      ill: serviceIllustrations.cloud,
      href: "/services/responsive-web-design",
      title: french ? "Design Responsive" : "Responsive Design",
      text: french ? "Une expérience parfaite sur tous les écrans." : "Perfect experience on all devices.",
    },
  ];

  return (
    <section id="services" className="relative py-14 sm:py-16 lg:py-20">
      {/* Shared gradients for the four illustrations. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">{serviceGradients}</svg>
      <div className="mx-auto grid w-full max-w-[88rem] gap-5 px-5 sm:grid-cols-2 sm:px-6 lg:px-10 xl:grid-cols-[minmax(0,0.9fr)_repeat(4,minmax(0,1fr))]">
        <div className="mb-3 sm:col-span-2 xl:col-span-1 xl:mb-0 xl:self-center">
          <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold text-[color:var(--foreground)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" aria-hidden="true" />
            {french ? "Mes Services" : "My Services"}
          </span>
          <h2 className="mt-3 text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-[color:var(--foreground)] sm:text-5xl">
            {french ? (
              <>Ce que je <span className="text-accent">fais ?</span></>
            ) : (
              <>What I <span className="text-accent">Do?</span></>
            )}
          </h2>
          <p className="mt-3 max-w-[26ch] text-lg leading-snug text-[color:var(--body)]">
            {french
              ? "De l'idée à la mise en ligne, je propose des solutions modernes pour vos besoins web."
              : "From concept to deployment, I offer modern solutions for your web needs."}
          </p>
          <Link
            href="/services"
            className="mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-full border-[1.5px] border-[color:var(--foreground)] px-6 text-[0.95rem] font-semibold text-[color:var(--foreground)] transition hover:-translate-y-0.5 hover:bg-[color:var(--pill)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {french ? "Voir tous les services" : "Explore All Services"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {cards.map((card, index) => (
          <Reveal key={card.href} delay={index * 0.05}>
            <Link
              href={card.href}
              className="service-card glass group relative flex h-full flex-col rounded-3xl p-5 pb-6 transition duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span className="service-ill">{card.ill}</span>
              <h3 className="mt-3 text-lg font-bold tracking-[-0.01em] text-[color:var(--foreground)]">{card.title}</h3>
              <p className="mt-1 max-w-[20ch] pr-10 text-[0.95rem] leading-snug text-[color:var(--muted)]">{card.text}</p>
              <span
                className="glass-pill absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full text-[color:var(--accent)] shadow-[0_8px_16px_-8px_rgba(43,47,240,0.5)] transition group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </Reveal>
        ))}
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
