"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { LocaleLink as Link } from "@/components/locale-link";
import {
  Check,
  Globe2,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
} from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { TubesBackground } from "@/components/TubesBackground";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, SectionHeader } from "@/components/ui";
import { siteConfig, whatsappUrl } from "@/config/site";
import { whyWorkWithMeItems } from "@/data/content";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const HomeBelowFold = dynamic(
  () => import("./home-below-fold").then((mod) => mod.HomeBelowFold),
  { ssr: true },
);

export function HomeSections() {
  return (
    <>
      <HeroSection />
      <TrustBarSection />
      <BenefitsBentoSection />
      <HomeBelowFold />
    </>
  );
}

function HeroSection() {
  const { language, content } = useLanguage();
  const h = content.hero;
  const headlineParts = h.headline.split(language === "fr" ? " pour " : " for ");

  return (
    <TubesBackground className="border-b border-slate-200">
      <section
        id="home"
        className="hero-section relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24"
      >
        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-600/12 px-3.5 py-1.5 text-xs font-medium text-sky-700 md:bg-sky-600/10 md:backdrop-blur">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="hidden h-full w-full rounded-full bg-sky-600 opacity-75 md:absolute md:inline-flex md:motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-600" />
                  </span>
                  {h.available}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700 md:bg-slate-50 md:backdrop-blur">
                  <Globe2 className="h-3.5 w-3.5 text-sky-600" />
                  {h.location}
                </span>
              </div>

              <p className="mt-7 text-xs font-semibold tracking-[0.08em] text-slate-600 sm:text-sm">
                {h.identity}
              </p>

              <h1 className="font-display mt-4 max-w-[13ch] text-balance text-[2.65rem] font-extrabold leading-[0.99] tracking-[-0.05em] text-slate-900 sm:text-6xl lg:text-[4.25rem]">
                {headlineParts.length === 2 ? (
                  <>
                    {headlineParts[0]}
                    <span className="hero-title-accent">
                      {language === "fr" ? " pour " : " for "}
                      {headlineParts[1]}
                    </span>
                  </>
                ) : (
                  h.headline
                )}
              </h1>

              <p className="mt-6 max-w-[34rem] text-pretty text-base leading-8 text-slate-600 sm:text-lg sm:leading-8">
                {h.description}
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <ButtonLink href="/#contact" variant="primary" className="min-h-13 w-full px-7 sm:w-auto">
                  {h.primaryCta}
                </ButtonLink>
                <ButtonLink href="/#projects" variant="secondary" className="min-h-13 w-full px-7 sm:w-auto">
                  {h.secondaryCta}
                </ButtonLink>
              </div>
            </div>

            <div className="md:animate-soft-float">
              <HeroVisual />
            </div>
          </div>

          <div className="mt-12 flex justify-center sm:mt-14">
            <a
              href="#projects"
              className="md:animate-scroll-bounce inline-flex min-h-11 items-center gap-2.5 rounded-full border border-slate-200 bg-[#ffffff]/35 px-4 text-xs font-medium text-slate-600 backdrop-blur-sm transition hover:border-sky-400/45 hover:text-slate-900"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-600" aria-hidden="true" />
              <span>{language === "fr" ? "Voir les réalisations" : "Explore selected work"}</span>
            </a>
          </div>
        </Container>
      </section>
    </TubesBackground>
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
                <span className="text-[#0050fe]">{french ? "Maroc / France" : "Morocco / France"}</span>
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
function BenefitsBentoSection() {
  const { language, content } = useLanguage();
  const b = content.benefits;
  const primaryService = services[0];
  const rowServices = services.slice(1, 4);

  return (
    <section
      id="services"
      className="cv-auto border-b border-slate-200 bg-[#ffffff] py-24 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader eyebrow={b.eyebrow} title={b.title} text={b.subtitle} />
          <ButtonLink href="/services" variant="secondary" className="w-full shrink-0 sm:w-fit">
            {b.viewServicesCta}
          </ButtonLink>
        </div>

        {/* Clean Asymmetrical 12-Col Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Bento Tile 1: Wide Feature Card */}
          <Reveal className="md:col-span-7">
            <article className="studio-card flex h-full flex-col justify-between rounded-[26px] p-7 sm:p-9">
              <div>
                <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-600/10 px-3 py-1 text-xs font-medium text-sky-700">
                  {b.featuredTag}
                </span>

                <h3 className="font-display mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {primaryService.title[language]}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                  {primaryService.description[language]}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {primaryService.benefits[language].map((benefit) => (
                    <li
                      key={benefit}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700"
                    >
                      <Check className="h-3.5 w-3.5 text-sky-600" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-5">
                <Link
                  href={`/services/${primaryService.slug}`}
                  className="inline-flex min-h-10 items-center text-sm font-semibold text-sky-600 transition hover:text-sky-700"
                >
                  {content.services.explore}
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Bento Tile 2: Direct Collaboration */}
          <Reveal delay={0.05} className="md:col-span-5">
            <article className="studio-card flex h-full flex-col justify-between rounded-[26px] p-7 sm:p-9">
              <div>
                <div className="flex items-center gap-2.5 text-sky-600">
                  <Sparkles className="h-5 w-5" />
                  <span className="text-xs font-medium text-sky-700">
                    {language === "fr" ? "Approche directe" : "Direct collaboration"}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold tracking-tight text-slate-900">
                  {b.soloTitle}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {b.soloDescription}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 sm:grid-cols-2">
                {whyWorkWithMeItems.slice(4, 6).map((item) => (
                  <div key={item.key}>
                    <p className="text-xs font-semibold text-slate-900">
                      {item.title[language]}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Bento Tile 3: Speed, Responsive & SEO */}
          <Reveal delay={0.08} className="md:col-span-5">
            <article className="studio-card flex h-full flex-col justify-between rounded-[26px] p-7 sm:p-9">
              <div>
                <div className="flex items-center gap-3 text-sky-600">
                  <Smartphone className="h-5 w-5 text-sky-700" />
                  <ShieldCheck className="h-5 w-5 text-sky-600" />
                </div>
                <h3 className="font-display mt-5 text-2xl font-bold tracking-tight text-slate-900">
                  {b.speedTitle}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {b.speedDescription}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                <Link
                  href="/services/responsive-web-design"
                  className="inline-flex min-h-10 items-center text-sm font-semibold text-slate-700 transition hover:text-sky-700"
                >
                  {services[4].title[language]}
                </Link>
                <span className="self-center text-slate-500" aria-hidden="true">
                  ·
                </span>
                <Link
                  href="/services/maintenance-seo"
                  className="inline-flex min-h-10 items-center text-sm font-semibold text-sky-600 transition hover:text-sky-700"
                >
                  {services[5].title[language]}
                </Link>
                <span className="self-center text-slate-500" aria-hidden="true">
                  ·
                </span>
                <Link
                  href="/tarifs"
                  className="inline-flex min-h-10 items-center text-sm font-semibold text-slate-700 transition hover:text-sky-700"
                >
                  {language === "fr" ? "Tarifs & Devis" : "Pricing & Scope"}
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Bento Tile 4: Wide Action Services Showcase */}
          <Reveal delay={0.1} className="md:col-span-7">
            <article className="studio-card flex h-full flex-col justify-between rounded-[26px] p-7 sm:p-9">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  {b.commerceTitle}
                </h3>
                <p className="mt-2.5 max-w-xl text-base leading-relaxed text-slate-600">
                  {b.commerceDescription}
                </p>

                <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-slate-200 bg-[#f8fafc]">
                  {rowServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="group flex min-h-14 items-center justify-between gap-4 px-5 py-3.5 transition hover:bg-slate-50"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 transition group-hover:text-sky-700">
                          {svc.title[language]}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {svc.eyebrow[language]}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-sky-600 opacity-80 transition group-hover:opacity-100">
                        {content.services.explore}
                      </span>
                    </Link>
                  ))}
                </div>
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
