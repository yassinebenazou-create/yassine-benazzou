"use client";

import Link from "@/components/localized-link";
import { CheckCircle2 } from "lucide-react";
import { AnswerList } from "@/components/answer-list";
import { PagePhoto } from "@/components/page-photo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { FinalCta } from "@/components/sections/home-sections";
import { ServiceCard } from "@/components/service-card";
import { ButtonLink, Container, PageHero, SectionHeader } from "@/components/ui";
import { featuredProjects } from "@/data/projects";
import { services, type Service } from "@/data/services";
import { serviceFaqs } from "@/data/service-faqs";
import { cn } from "@/lib/utils";

export function ServicesArchiveView() {
  const { language, content } = useLanguage();
  const s = content.services;

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} text={s.subtitle}>
        <ButtonLink href="/contact">
          {s.inquire}
        </ButtonLink>
      </PageHero>

      <section className="border-b border-slate-200 bg-[#f8fafc] py-24 sm:py-28">
        <Container>
          {/* Asymmetrical Bento spans breaking 3-column repetition */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {services.map((service, index) => {
              const spanClass =
                index === services.length - 1 && index % 2 === 0
                  ? "md:col-span-12"
                  : index === 0 || index === 3 || index === 4
                    ? "md:col-span-7"
                    : "md:col-span-5";

              return (
                <Reveal key={service.slug} delay={index * 0.04} className={spanClass}>
                  <ServiceCard service={service} headingLevel="h2" />
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 grid gap-6 border-t border-slate-200 pt-14 lg:grid-cols-2">
            <div className="studio-card rounded-[24px] p-7">
              <p className="text-xs font-medium text-sky-600">
                {language === "fr" ? "Marchés accompagnés" : "Regional Focus"}
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-slate-900">
                {language === "fr"
                  ? "Développement web pour le Maroc et la France"
                  : "Web development for Morocco & France"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {language === "fr"
                  ? "Découvrez les prestations adaptées aux entreprises basées au Maroc ou à la collaboration à distance avec les PME en France."
                  : "Explore dedicated pages tailored for businesses in Morocco and remote B2B teams in France."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/devis" variant="primary">
                  {language === "fr" ? "Simulateur de devis" : "Quote Estimator"}
                </ButtonLink>
                <ButtonLink href="/creation-site-web-maroc" variant="secondary">
                  {language === "fr" ? "Création site web Maroc" : "Morocco Web Services"}
                </ButtonLink>
                <ButtonLink href="/creation-site-web-france" variant="secondary">
                  {language === "fr" ? "Développeur freelance France" : "France Remote Services"}
                </ButtonLink>
              </div>
            </div>

            <div className="studio-card rounded-[24px] p-7">
              <p className="text-xs font-medium text-sky-600">
                {language === "fr" ? "Exemples réalisés" : "Selected Case Studies"}
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-slate-900">
                {language === "fr"
                  ? "Projets vitrines, e-commerce et refontes en ligne"
                  : "Live showcase, e-commerce & redesign builds"}
              </h2>
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {featuredProjects.slice(0, 4).map((project) => (
                  <Link
                    key={project.slug}
                    href={`/realisations/${project.slug}`}
                    className="rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-sm text-slate-700 transition hover:border-sky-400/40 hover:text-slate-900"
                  >
                    <span className="block font-semibold text-slate-900">{project.name}</span>
                    <span className="block text-xs text-slate-500">
                      {project.industry[language]}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}

export function ServiceDetailView({ service }: { service: Service }) {
  const { language, content } = useLanguage();
  const sub = content.subpages;

  const breadcrumbs = [
    { name: sub.homeCrumb, href: "/" },
    { name: sub.servicesCrumb, href: "/services" },
    { name: service.title[language], href: `/services/${service.slug}` },
  ];

  const matchingProjects = featuredProjects.filter(
    (p) => p.relatedServiceSlug === service.slug,
  );
  const displayProjects =
    matchingProjects.length > 0 ? matchingProjects.slice(0, 3) : featuredProjects.slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={service.eyebrow[language]}
        title={service.title[language]}
        text={service.description[language]}
      >
        {service.quoteOnly ? null : (
          <ButtonLink href="/devis">
            {language === "fr" ? "Estimer mon projet" : "Estimate My Project"}
          </ButtonLink>
        )}
        <ButtonLink href="/contact" variant={service.quoteOnly ? "primary" : "secondary"}>
          {content.services.inquire}
        </ButtonLink>
      </PageHero>

      {serviceFaqs[service.slug] ? (
        <section className="border-b border-slate-200 bg-[#f8fafc] py-14 sm:py-16">
          <Container>
            <h2 className="font-display mb-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {language === "fr" ? "L'essentiel en trois réponses" : "Three quick answers"}
            </h2>
            <AnswerList items={serviceFaqs[service.slug][language]} />
            <PagePhoto path={`/services/${service.slug}`} lang={language} className="mt-10" />
          </Container>
        </section>
      ) : null}

      {service.pageSpecificContent && (
        <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
              <SectionHeader
                eyebrow={service.eyebrow[language]}
                title={service.pageSpecificContent.heading[language]}
              />
              <div>
                <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                  {service.pageSpecificContent.body[language]}
                </p>
                <ul className="mt-6 space-y-3">
                  {service.pageSpecificContent.checkpoints[language].map((checkpoint) => (
                    <li key={checkpoint} className="flex gap-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                      <span>{checkpoint}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>
      )}

      <section className="bg-[#f8fafc] py-20 sm:py-24">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHeader
              eyebrow={sub.serviceDetailsEyebrow}
              title={sub.serviceDetailsTitle}
              text={sub.serviceDetailsText}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {service.features[language].map((feature, idx) => (
                <div
                  key={feature}
                  className={cn(
                    "studio-card rounded-2xl p-6",
                    idx === 0 && "sm:col-span-2",
                  )}
                >
                  <CheckCircle2 className="h-5 w-5 text-sky-600" />
                  <p className="mt-4 text-base font-semibold text-slate-900">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 border-t border-slate-200 pt-14">
            <p className="text-xs font-medium text-sky-600">
              {service.quoteOnly
                ? language === "fr" ? "Des sites que j'ai réalisés" : "Websites I have built"
                : language === "fr" ? "Études de cas associées" : "Related Case Studies"}
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {displayProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/realisations/${project.slug}`}
                  className="studio-card group rounded-2xl p-5"
                >
                  <span className="block text-xs font-medium text-sky-600">
                    {project.projectType[language]}
                  </span>
                  <span className="font-display mt-1.5 block text-lg font-bold text-slate-900 transition group-hover:text-sky-700">
                    {project.name}
                  </span>
                  <span className="mt-2 block text-xs leading-relaxed text-slate-600">
                    {project.summary[language]}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
