"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/localized-link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Eye,
  Globe2,
  Languages,
  Layers,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { ServiceTile } from "@/components/service-card";
import { TubesBackground } from "@/components/TubesBackground";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container } from "@/components/ui";
import { siteConfig, whatsappUrl } from "@/config/site";
import { verifiedTechnologies, whyWorkWithMeItems } from "@/data/content";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const HomeBelowFold = dynamic(
  () => import("./home-below-fold").then((mod) => mod.HomeBelowFold),
  { ssr: true },
);

export function HomeSections({ projectCount }: { projectCount: number }) {
  return (
    <>
      <HeroSection projectCount={projectCount} />
      <TrustBarSection />
      <BenefitsBentoSection />
      <HomeBelowFold />
    </>
  );
}

function HeroSection({ projectCount }: { projectCount: number }) {
  const { language, content } = useLanguage();
  const h = content.hero;
  const joiner = language === "fr" ? " pour " : " for ";
  const headlineParts = h.headline.split(joiner);
  const [firstName, ...lastNames] = siteConfig.name.split(" ");

  return (
    <TubesBackground>
      <section id="home" className="hero-section relative pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="hidden h-full w-full rounded-full bg-emerald-400 opacity-75 md:absolute md:inline-flex md:motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {h.available}
                </span>
                <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700">
                  <Globe2 className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                  {h.location}
                </span>
              </div>

              <h1 className="font-display mt-7">
                <span className="hero-name block text-[clamp(2.9rem,11.5vw,5.6rem)] font-black leading-[0.92] text-ink">
                  {firstName}
                </span>
                <span className="relative inline-block">
                  <span className="hero-name text-gradient-blue block pb-2 text-[clamp(2.9rem,11.5vw,5.6rem)] font-black leading-[0.92]">
                    {lastNames.join(" ")}
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 300 24" fill="none" className="absolute -bottom-2 end-0 h-4 w-3/5 text-sky-600 sm:h-5">
                    <path d="M4 18C80 6 190 2 296 8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M60 22C130 14 210 12 280 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".55" />
                  </svg>
                </span>
                <span className="mt-6 block max-w-[30ch] text-balance text-2xl font-extrabold leading-[1.15] tracking-[-0.03em] text-ink sm:text-3xl lg:text-[2.1rem]">
                  {headlineParts.length === 2 ? (
                    <>
                      {headlineParts[0]}
                      <span className="hero-title-accent">
                        {joiner}
                        {headlineParts[1]}
                      </span>
                    </>
                  ) : (
                    h.headline
                  )}
                </span>
              </h1>

              <p className="mt-5 max-w-[34rem] text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {h.description}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <ButtonLink href="/#contact" variant="primary" className="min-h-13 w-full px-7 sm:w-auto">
                  {h.primaryCta}
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/#projects" variant="secondary" className="min-h-13 w-full gap-3 ps-2 pe-6 sm:w-auto">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/80 text-ink" aria-hidden="true">
                    <Eye className="h-4 w-4" />
                  </span>
                  {h.secondaryCta}
                </ButtonLink>
              </div>
            </div>

            <div>
              <HeroVisual />
            </div>
          </div>

          <StatsStrip projectCount={projectCount} />

          <div className="mt-8 flex justify-center">
            <a
              href="#projects"
              className="group inline-flex min-h-11 flex-col items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-ink"
            >
              <span className="flex h-8 w-5 justify-center rounded-full border-2 border-slate-400 pt-1.5 transition group-hover:border-sky-600" aria-hidden="true">
                <span className="md:animate-scroll-bounce h-1.5 w-1 rounded-full bg-sky-600" />
              </span>
              <span>{h.visual.scrollLabel}</span>
            </a>
          </div>
        </Container>
      </section>
    </TubesBackground>
  );
}

/* Simplified technology marks (decorative, labelled for screen readers). */
const techMarks: { name: string; className: string; svg: ReactNode }[] = [
  {
    name: "Next.js",
    className: "bg-ink text-white",
    svg: <span className="font-display text-base font-black leading-none">N</span>,
  },
  {
    name: "React",
    className: "bg-white text-[#149eca]",
    svg: (
      <svg viewBox="-11.5 -10.2 23 20.5" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.1">
        <circle r="2.05" fill="currentColor" stroke="none" />
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    className: "bg-white text-[#06b6d4]",
    svg: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
      </svg>
    ),
  },
  {
    name: "Laravel",
    className: "bg-white text-[#f05340]",
    svg: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M3 5.5 7 3.2l4 2.3v9.2l4-2.3V8.1l4-2.3 2 1.2v9.2l-8 4.6-8-4.6V5.5Z" />
        <path d="M7 3.2v9.2l4 2.3M15 12.4l4 2.3M19 5.8v4.6" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    className: "bg-white text-[#5fa04e]",
    svg: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M12 2.5 20.5 7.3v9.4L12 21.5l-8.5-4.8V7.3L12 2.5Z" />
        <text x="12" y="15.2" textAnchor="middle" fontSize="7" fontWeight="700" fill="currentColor" stroke="none" fontFamily="system-ui, sans-serif">JS</text>
      </svg>
    ),
  },
  {
    name: "MongoDB",
    className: "bg-white text-[#13aa52]",
    svg: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
        <path d="M12.2 2c1.6 2.2 4.8 5.1 4.8 9.6 0 4.6-3.2 6.9-4.4 7.6l-.3 2.8h-.6l-.3-2.8C10.2 18.5 7 16.2 7 11.6 7 7.1 10.6 4.2 12.2 2Z" />
      </svg>
    ),
  },
];

function StatsStrip({ projectCount }: { projectCount: number }) {
  const { content } = useLanguage();
  const s = content.hero.stats;
  const stats = [
    { icon: BriefcaseBusiness, value: `${projectCount}`, label: s.projects },
    { icon: Layers, value: `${services.length}`, label: s.services },
    { icon: Languages, value: "EN / FR", label: s.bilingual },
  ];
  const stack = techMarks.filter((mark) => verifiedTechnologies.includes(mark.name));

  return (
    <div className="glass-card mt-10 flex flex-col gap-5 rounded-[1.75rem] p-4 sm:p-5 lg:mt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:rounded-full lg:py-3 lg:ps-8 lg:pe-3">
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-slate-300/70 sm:rtl:divide-x-reverse lg:flex-1">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-3.5 sm:justify-center lg:justify-start lg:px-6 lg:first:ps-0">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/80 text-sky-600 shadow-[0_8px_20px_-12px_rgba(37,36,248,0.6)]" aria-hidden="true">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-xl font-extrabold leading-tight tracking-tight text-ink">{value}</dd>
              <dd className="text-xs font-medium text-slate-600">{label}</dd>
            </div>
          </div>
        ))}
      </dl>

      <ul
        aria-label={s.stackLabel}
        className="flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-white/90 bg-white/60 px-4 py-2.5 sm:gap-3"
      >
        {stack.map((mark) => (
          <li key={mark.name} title={mark.name} className={cn("grid h-10 w-10 place-items-center rounded-full shadow-[0_6px_16px_-10px_rgba(11,12,34,0.5)]", mark.className)}>
            <span aria-hidden="true" className="grid place-items-center">{mark.svg}</span>
            <span className="sr-only">{mark.name}</span>
          </li>
        ))}
      </ul>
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
    <section id="client-projects" aria-label={french ? "PROJETS LIVR\u00c9S & VILLES ACCOMPAGN\u00c9ES" : t.label} className="py-12 sm:py-14 lg:py-16">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-sm">
              {french ? "PROJETS LIVR\u00c9S & VILLES ACCOMPAGN\u00c9ES" : "PROJECTS DELIVERED & CITIES SERVED"}
            </p>
            <h2 className="mt-2 text-lg font-bold leading-snug text-[#14135e] sm:text-xl lg:text-2xl">
              {french
                ? "Casablanca, Agadir, El Jadida, Maroc & international"
                : "Casablanca, Agadir, El Jadida, Morocco & worldwide"}
              <span className="whitespace-nowrap">
                {" \u00b7 "}
                <span className="text-[#2524f8]">{french ? "Maroc / France" : "Morocco / France"}</span>
              </span>
            </h2>
          </div>

          <a
            href={siteConfig.socials.googleReview}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-white bg-white/70 px-5 text-sm font-semibold text-sky-700 shadow-[0_10px_28px_-18px_rgba(37,36,248,0.5)] backdrop-blur transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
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
                        <svg aria-hidden="true" viewBox="0 0 96 96" fill="none" className="h-16 w-16 text-sky-500 transition-transform duration-300 group-hover:scale-105">
                          <circle cx="71" cy="22" r="8" fill="#a3a9ff" />
                          <path d="M8 55 29 29l15 18 12-14 27 31H8Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
                          <path d="m20 52 9-11 8 9m16 2 3-4 8 9" stroke="#2524f8" strokeWidth="2.5" strokeLinecap="round" />
                          <circle cx="30" cy="69" r="8" stroke="#14135e" strokeWidth="3.5" />
                          <circle cx="68" cy="69" r="8" stroke="#14135e" strokeWidth="3.5" />
                          <path d="m30 69 12-16 14 16H30Zm12-16h13l7 7m-19-7-4-7h-8" stroke="#14135e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      <span className="mt-3 text-center text-sm font-bold text-[#14135e] sm:text-base">{client.name}</span>
                    </>
                  );

                  const itemClass = "group client-marquee-item flex min-h-32 flex-col items-center justify-center text-center transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-4";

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
function BenefitsBentoSection() {
  const { language, content } = useLanguage();
  const b = content.benefits;

  return (
    <section id="services" className="cv-auto relative py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Intro column (reference: "My Services / What I Do?") */}
          <div className="flex flex-col justify-center sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:pe-4">
            <p className="glass-pill inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-sky-700">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-600" aria-hidden="true" />
              {b.eyebrow}
            </p>
            <h2 className="font-display mt-5 text-balance text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.35rem]">
              {b.title}
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-slate-600">{b.subtitle}</p>
            <ButtonLink href="/services" variant="secondary" className="mt-7 w-full border-ink/70 sm:w-fit">
              {b.viewServicesCta}
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </ButtonLink>
          </div>

          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.04} className="h-full">
              <ServiceTile service={service} />
            </Reveal>
          ))}
        </div>

        {/* Why work with me: kept from the previous layout, restyled as glass cards */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          <Reveal className="h-full">
            <article className="studio-card flex h-full flex-col rounded-[1.75rem] p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-sky-600">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-semibold text-sky-700">
                  {language === "fr" ? "Approche directe" : "Direct collaboration"}
                </span>
              </div>
              <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-ink">{b.soloTitle}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">{b.soloDescription}</p>
              <div className="mt-6 grid grid-cols-1 gap-2 border-t border-white/80 pt-4 sm:grid-cols-2">
                {whyWorkWithMeItems.slice(4, 6).map((item) => (
                  <p key={item.key} className="flex items-center gap-2 text-xs font-semibold text-ink">
                    <Check className="h-3.5 w-3.5 shrink-0 text-sky-600" aria-hidden="true" />
                    {item.title[language]}
                  </p>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.05} className="h-full">
            <article className="studio-card flex h-full flex-col rounded-[1.75rem] p-6 sm:p-7">
              <div className="flex items-center gap-3 text-sky-600" aria-hidden="true">
                <Smartphone className="h-5 w-5 text-sky-700" />
                <ShieldCheck className="h-5 w-5 text-sky-600" />
              </div>
              <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-ink">{b.speedTitle}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">{b.speedDescription}</p>
              <div className="mt-6 flex flex-wrap gap-x-3 border-t border-white/80 pt-4">
                <Link href="/services/responsive-web-design" className="inline-flex min-h-10 items-center text-sm font-semibold text-slate-700 transition hover:text-sky-700">
                  {services[4].title[language]}
                </Link>
                <span className="self-center text-slate-400" aria-hidden="true">·</span>
                <Link href="/services/maintenance-seo" className="inline-flex min-h-10 items-center text-sm font-semibold text-sky-600 transition hover:text-sky-700">
                  {services[5].title[language]}
                </Link>
                <span className="self-center text-slate-400" aria-hidden="true">·</span>
                <Link href="/tarifs" className="inline-flex min-h-10 items-center text-sm font-semibold text-slate-700 transition hover:text-sky-700">
                  {language === "fr" ? "Tarifs & Devis" : "Pricing & Scope"}
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <article className="studio-card flex h-full flex-col rounded-[1.75rem] p-6 sm:p-7">
              <span className="w-fit rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                {b.featuredTag}
              </span>
              <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-ink">{b.commerceTitle}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">{b.commerceDescription}</p>
              <div className="mt-6 border-t border-white/80 pt-4">
                <Link href="/devis" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-sky-600 transition hover:text-sky-700">
                  {content.nav.letsTalk}
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function FinalCta() {
  const { content } = useLanguage();
  const c = content.contact;

  return (
    <section className="cv-auto py-20 sm:py-24 lg:py-28">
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
