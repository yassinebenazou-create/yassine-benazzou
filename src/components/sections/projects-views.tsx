"use client";

import Image from "next/image";
import { LocaleLink as Link } from "@/components/locale-link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { FinalCta } from "@/components/sections/home-sections";
import { ButtonLink, Container, PageHero, SectionHeader } from "@/components/ui";
import { additionalProjects, featuredProjects, getProject, type Project } from "@/data/projects";
import { getService } from "@/data/services";

function ProjectPreviewImage({ project, compact = false }: { project: Project; compact?: boolean }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-label={`${project.name} website preview`}
        className={`absolute inset-0 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-100 ${compact ? "p-1.5" : "p-4 sm:p-6"}`}
      >
        <div className="flex h-full flex-col rounded-md border border-slate-200 bg-white/90 shadow-sm">
          <div className="flex h-5 items-center gap-1 border-b border-slate-100 px-2">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
          </div>
          <div className={`flex flex-1 flex-col justify-center ${compact ? "items-center px-1" : "px-4 sm:px-6"}`}>
            <span className={`font-semibold tracking-tight text-slate-800 ${compact ? "text-[6px]" : "text-base sm:text-xl"}`}>
              {project.name}
            </span>
            {!compact ? (
              <>
                <span className="mt-1 text-[10px] text-slate-500 sm:text-xs">{project.industry.en}</span>
                <span className="mt-3 h-1.5 w-2/3 rounded-full bg-sky-100" />
                <span className="mt-1.5 h-1.5 w-1/2 rounded-full bg-slate-100" />
              </>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={compact ? "" : project.name}
      fill
      sizes={compact ? "80px" : "(max-width: 640px) 70vw, (max-width: 1024px) 38vw, 25vw"}
      unoptimized={project.image.endsWith(".svg")}
      onError={() => setFailed(true)}
      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
    />
  );
}

export function ProjectsArchiveView() {
  const { language } = useLanguage();
  const archiveProjects = [...featuredProjects, ...additionalProjects];

  return (
    <>
      <section className="min-h-screen bg-[#f4f7fb] pb-20 pt-28 sm:pt-32">
        <div className="mx-auto w-full max-w-[1900px] px-5 sm:px-8 lg:px-12">
          <header className="mx-auto mb-11 flex max-w-3xl flex-col items-center text-center sm:mb-12">
            <p className="mb-3 rounded-full border border-sky-200 bg-white px-3.5 py-1 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-sky-700 shadow-sm">
              {language === "fr" ? "Projets sélectionnés" : "Selected work"}
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-[-0.045em] text-[#173652] sm:text-5xl lg:text-[3.5rem]">
              <span>Portfolio</span>
              <span className="mx-2 text-slate-300 sm:mx-3" aria-hidden="true">—</span>
              <span className="text-[#0050fe]">
                {language === "fr" ? "Réalisations" : "Selected Projects"}
              </span>
            </h1>
            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-sky-400 to-[#0050fe]" />
          </header>

          <div className="grid gap-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-11">
            {archiveProjects.map((project, index) => (
              <Reveal key={project.slug} delay={(index % 3) * 0.07}>
                <Link
                  href={`/realisations/${project.slug}`}
                  aria-label={`${language === "fr" ? "Voir le projet" : "View project"}: ${project.name}`}
                  className="group relative block aspect-[1.5] overflow-hidden rounded-[18px] bg-gradient-to-br from-[#173652] via-[#174d85] to-[#0050fe] p-5 shadow-[0_12px_30px_-18px_rgba(23,54,82,0.4)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_40px_-20px_rgba(23,54,82,0.55)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0050fe]/40 sm:p-7"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-[#071a36]/25" />
                  <div className="absolute inset-x-[14%] top-[12%] z-10">
                    <div className="relative aspect-[1.53] overflow-hidden rounded-t-[8px] border-[5px] border-[#17212b] bg-white shadow-[0_9px_20px_rgba(5,35,50,0.35)] sm:border-[6px]">
                      <ProjectPreviewImage project={project} />
                    </div>
                    <div className="relative left-1/2 h-3 w-[116%] -translate-x-1/2 rounded-b-[5px] bg-gradient-to-b from-[#d9e0e5] to-[#88939c] shadow-md after:absolute after:left-[42%] after:top-0 after:h-1 after:w-[16%] after:rounded-b-md after:bg-[#65727b]" />
                    <div className="mx-auto h-1 w-[22%] rounded-b-full bg-[#62737b]/70" />
                  </div>

                  <div className="absolute bottom-[9%] right-[14%] z-20 h-[46%] w-[15%] min-w-[42px] overflow-hidden rounded-[12px] border-[4px] border-[#17212b] bg-white shadow-[0_8px_18px_rgba(5,35,50,0.4)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-2 sm:rounded-[15px]">
                    <div className="absolute left-1/2 top-0 z-10 h-[5px] w-[38%] -translate-x-1/2 rounded-b-md bg-[#17212b]" />
                    <ProjectPreviewImage project={project} compact />
                  </div>

                  <span className="absolute inset-0 z-30 flex items-center justify-center bg-[#102943]/0 opacity-0 transition-all duration-300 group-hover:bg-[#102943]/20 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="rounded-full bg-[#0050fe] px-5 py-2.5 text-sm font-semibold text-white shadow-lg">
                      {language === "fr" ? "Voir le projet" : "View project"}
                      <span className="sr-only">: {project.name}</span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
const caseCopy = {
  en: {
    contextEyebrow: "Context & Challenge",
    contextTitle: "What the Project Needed to Solve",
    objectivesLabel: "Key Objectives",
    solutionEyebrow: "Technical Solution & Architecture",
    deliverablesTitle: "Delivered Scope",
    roleLabel: "Role",
    typeLabel: "Project Type",
    relatedServiceLabel: "Related Service",
    similarEyebrow: "Have a Similar Project?",
    similarTitle: "Build a Clear, Fast Website for Your Business.",
    similarText:
      "Based in El Jadida, Morocco — collaborating directly with clients across Morocco and remotely with teams in France. Start with an instant indicative budget range or send your brief directly.",
    estimateCta: "Estimate My Project (/devis)",
    contactCta: "Contact Directly",
    relatedEyebrow: "Continue Exploring",
    relatedTitle: "Related Case Studies",
    viewCase: "Read Case Study",
    visualLabel: "Visual Showcase",
  },
  fr: {
    contextEyebrow: "Contexte & Enjeux",
    contextTitle: "Ce que le Projet Devait Résoudre",
    objectivesLabel: "Objectifs Clés",
    solutionEyebrow: "Solution Technique & Architecture",
    deliverablesTitle: "Périmètre Livré",
    roleLabel: "Rôle",
    typeLabel: "Type de Projet",
    relatedServiceLabel: "Service Associé",
    similarEyebrow: "Vous avez un projet similaire ?",
    similarTitle: "Concevez un Site Rapide et Fiable Pour Votre Activité.",
    similarText:
      "Basé à El Jadida (Maroc), j'accompagne les entreprises au Maroc et 100 % à distance en France. Obtenez une estimation indicative ou envoyez directement votre brief.",
    estimateCta: "Estimer mon projet (/devis)",
    contactCta: "Discuter de mon projet",
    relatedEyebrow: "Explorer d'autres études",
    relatedTitle: "Études de Cas Similaires",
    viewCase: "Voir l'étude de cas",
    visualLabel: "Aperçu Visuel",
  },
} as const;

export function ProjectDetailView({ project }: { project: Project }) {
  const { language, content } = useLanguage();
  const sub = content.subpages;
  const labels = content.projects;
  const copy = caseCopy[language];

  const tags =
    project.technologies.length > 0
      ? project.technologies
      : project.highlights[language];
  const relatedService = getService(project.relatedServiceSlug);
  const relatedProjects = project.relatedSlugs
    .map((slug) => getProject(slug))
    .filter((item): item is Project => Boolean(item));

  const breadcrumbs = [
    { name: sub.homeCrumb, href: "/" },
    { name: sub.projectsCrumb, href: "/realisations" },
    { name: project.name, href: `/realisations/${project.slug}` },
  ];

  const imageAlt =
    language === "fr"
      ? `Capture d'écran du projet ${project.name} (${project.projectType.fr} — ${project.industry.fr})`
      : `Website screenshot for ${project.name} (${project.projectType.en} — ${project.industry.en})`;

  return (
    <>
      <PageHero
        eyebrow={`${project.projectType[language]} · ${project.industry[language]}`}
        title={project.name}
        text={project.summary[language]}
      >
        {project.url ? (
          <ButtonLink href={project.url} external variant="primary">
            <span>{labels.viewLive}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        ) : null}
        <ButtonLink href="/devis" variant={project.url ? "secondary" : "primary"}>
          {copy.estimateCta}
        </ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          {copy.contactCta}
        </ButtonLink>
      </PageHero>

      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs items={breadcrumbs} />
            <Link
              href="/realisations"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-sky-600"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{labels.backToProjects}</span>
            </Link>
          </div>

          {/* 1. Visual Showcase */}
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-slate-200 bg-white">
              <Image
                src={project.image}
                alt={imageAlt}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 1152px"
                unoptimized={project.image.endsWith(".svg")}
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                {copy.visualLabel} — {project.name} ({project.projectType[language]})
              </span>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-sky-600 hover:text-sky-700"
                >
                  <span>{project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <span>{labels.studioShowcase}</span>
              )}
            </figcaption>
          </figure>

          {/* 2. Context, Challenge, Technical Solution & Deliverables */}
          <div className="mt-14 grid gap-12 lg:grid-cols-[0.78fr_1.22fr]">
            <aside className="h-fit rounded-[24px] border border-slate-200 bg-white p-6 sm:p-7 lg:sticky lg:top-28">
              <h2 className="font-display text-lg font-bold text-slate-900">{sub.projectInfo}</h2>
              <dl className="mt-5 space-y-5 text-sm">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    {copy.typeLabel}
                  </dt>
                  <dd className="mt-1.5 font-medium text-slate-900">
                    {project.projectType[language]}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    {copy.roleLabel}
                  </dt>
                  <dd className="mt-1.5 font-medium text-slate-900">
                    {project.role[language]}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    {sub.sector}
                  </dt>
                  <dd className="mt-1.5 font-medium text-slate-900">
                    {project.industry[language]}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    {project.technologies.length > 0 ? sub.technologies : sub.deliverables}
                  </dt>
                  <dd className="mt-2.5 flex flex-wrap gap-2">
                    {tags.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
                {relatedService ? (
                  <div className="border-t border-slate-200 pt-4">
                    <dt className="font-mono text-xs uppercase tracking-wider text-slate-500">
                      {copy.relatedServiceLabel}
                    </dt>
                    <dd className="mt-1.5">
                      <Link
                        href={`/services/${relatedService.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-700"
                      >
                        <span>{relatedService.title[language]}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </dd>
                  </div>
                ) : null}
              </dl>

              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-sky-600 px-5 text-sm font-semibold text-white transition hover:bg-sky-700"
                >
                  <span>{labels.viewLive}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500">
                  {labels.studioShowcase}
                </p>
              )}
            </aside>

            <div className="space-y-12">
              {/* Context & Challenge */}
              <div className="rounded-[24px] border border-slate-200 bg-white p-6 sm:p-8">
                <p className="text-xs font-medium text-sky-600">{copy.contextEyebrow}</p>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900">
                  {copy.contextTitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {project.context[language]}
                </p>

                <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {copy.objectivesLabel}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.needs[language].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-base"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Solution & Architecture */}
              <div>
                <SectionHeader
                  eyebrow={copy.solutionEyebrow}
                  title={sub.proposedSolution}
                  text={project.solution[language]}
                />
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.technicalHighlights[language].map((item) => (
                    <div
                      key={item.title}
                      className="studio-card rounded-2xl p-5 sm:p-6"
                    >
                      <div className="flex items-center gap-2 text-sky-600">
                        <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features & Delivered Scope */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-[24px] border border-slate-200 bg-white p-6">
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {sub.keyFeatures}
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                    {project.features[language].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-white p-6">
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {copy.deliverablesTitle}
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                    {project.deliverables[language].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Conversion Block -> /devis & /contact */}
          <div className="mt-16 rounded-[26px] border border-sky-400/25 bg-sky-600/[0.05] p-7 sm:p-10">
            <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-xs font-medium text-sky-600">{copy.similarEyebrow}</p>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {copy.similarTitle}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  {copy.similarText}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <ButtonLink href="/devis" variant="primary" className="w-full">
                  {copy.estimateCta}
                </ButtonLink>
                <ButtonLink href="/contact" variant="secondary" className="w-full">
                  {copy.contactCta}
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* 4. Related Case Studies */}
          {relatedProjects.length > 0 ? (
            <div className="mt-16 border-t border-slate-200 pt-14">
              <SectionHeader
                eyebrow={copy.relatedEyebrow}
                title={copy.relatedTitle}
              />
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {relatedProjects.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/realisations/${related.slug}`}
                    className="studio-card group flex flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <p className="text-xs font-medium text-sky-600">
                        {related.projectType[language]}
                      </p>
                      <h3 className="font-display mt-2 text-xl font-bold text-slate-900 transition group-hover:text-sky-700">
                        {related.name}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                        {related.summary[language]}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600">
                      <span>{copy.viewCase}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
