"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "@/components/localized-link";
import { ArrowUpRight, CheckCircle2, ExternalLink, Mail, MapPin, MessageCircle, Star } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { ProjectCard } from "@/components/project-card";
import { techLogos } from "@/components/tech-logos";
import { Reveal } from "@/components/reveal";
import { InstagramIcon, LinkedinIcon } from "@/components/social-icons";
import { ButtonLink, Container, SectionHeader } from "@/components/ui";
import { siteConfig, whatsappUrl } from "@/config/site";
import { targetMarkets, verifiedTechnologies, workProcessSteps } from "@/data/content";
import { faqItems } from "@/data/faq";
import { featuredProjects } from "@/data/projects";
import { verifiedTestimonials } from "@/data/testimonials";

const FaqAccordion = dynamic(
  () => import("@/components/faq-accordion").then((mod) => mod.FaqAccordion),
  { ssr: true },
);

const ContactForm = dynamic(
  () => import("@/components/contact-form").then((mod) => mod.ContactForm),
  { ssr: true },
);

export function HomeBelowFold() {
  return (
    <>
      <StatementAndProjectsSection />
      <HowItWorksSection />
      <TechnologySection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}

function StatementAndProjectsSection() {
  const { content } = useLanguage();
  const p = content.projects;
  const st = content.statement;
  const a = content.about;

  return (
    <section
      id="projects"
      className="cv-auto border-b border-slate-200 bg-[#f8fafc] py-24 sm:py-28 lg:py-32"
    >
      <Container>
        {/* Bold Full-Width Statement */}
        <Reveal>
          <div className="rounded-[28px] border border-slate-200 bg-[#ffffff] p-8 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)] sm:p-12 lg:p-16">
            <p className="text-xs font-medium text-sky-600">
              {st.eyebrow}
            </p>
            <p className="font-display mt-4 max-w-5xl text-balance text-2xl font-bold tracking-[-0.03em] text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
              {st.headline}
            </p>
          </div>
        </Reveal>

        {/* Responsive Bento Project Grid */}
        <div className="mt-20 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader eyebrow={p.eyebrow} title={p.title} text={p.subtitle} />
          <ButtonLink href="/realisations" variant="secondary" className="w-full shrink-0 sm:w-fit">
            {p.viewAll}
          </ButtonLink>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-6">
          {featuredProjects.map((project, index) => {
            const spanClass =
              index < 2
                ? "md:col-span-3"
                : index < 4
                  ? "md:col-span-3 lg:col-span-2"
                  : "md:col-span-6 lg:col-span-2";

            return (
              <Reveal key={project.slug} delay={index * 0.05} className={spanClass}>
                <ProjectCard project={project} headingLevel="h3" />
              </Reveal>
            );
          })}
        </div>

        {/* Asymmetrical Founder & Stack Block */}
        <div
          id="about"
          className="mt-20 grid items-center gap-10 border-t border-slate-200 pt-16 lg:grid-cols-12 lg:gap-14"
        >
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-[#ffffff] p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]">
                <Image
                  src="/profile/coveragence.webp"
                  alt="Yassine Benazzou — Independent Web Developer & Designer"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 pb-1.5 pt-3.5 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin className="h-4 w-4 text-sky-600" />
                  {a.badge}
                </span>
                <span className="font-medium text-sky-600">{siteConfig.city}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <SectionHeader eyebrow={a.eyebrow} title={a.title} />
            <div className="mt-5 max-w-xl space-y-3 text-base leading-relaxed text-slate-600">
              {a.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7">
              <p className="text-xs font-medium text-slate-500">
                {a.stackTitle}
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {a.strengths.map((strength) => (
                  <li key={strength} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2b2ff0]" aria-hidden="true" />
                    {strength}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/#contact" variant="primary" className="w-full sm:w-auto">
                {a.cta}
              </ButtonLink>
              <ButtonLink href="/a-propos" variant="secondary" className="w-full sm:w-auto">
                {a.moreAboutCta}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function HowItWorksSection() {
  const { language, content } = useLanguage();
  const pr = content.process;

  return (
    <section
      id="process"
      className="cv-auto border-b border-slate-200 bg-[#ffffff] py-24 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeader
                eyebrow={pr.eyebrow}
                title={pr.title}
                text={pr.subtitle}
              />
              <div className="mt-8">
                <ButtonLink href="/#contact" variant="primary" className="w-full sm:w-auto">
                  {pr.cta}
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <ol className="divide-y divide-white/10 rounded-[26px] border border-slate-200 bg-[#ffffff] shadow-[0_20px_50px_-28px_rgba(0,0,0,0.9)]">
            {workProcessSteps.map((step, index) => (
              <li key={step.step} className="border-l-2 border-l-transparent p-6 transition hover:border-l-sky-400 sm:p-9">
                <Reveal delay={index * 0.05}>
                  <p className="text-xs font-medium text-sky-600">
                    {pr.stepLabel} {index + 1}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {step.title[language]}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-base leading-relaxed text-slate-600">
                    {step.description[language]}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

function TestimonialsSection() {
  const { language, content } = useLanguage();
  const tm = content.testimonials;

  return (
    <section
      id="testimonials"
      className="cv-auto border-b border-slate-200 bg-[#f8fafc] py-24 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              eyebrow={tm.eyebrow}
              title={tm.title}
              text={tm.subtitle}
            />

            <div className="studio-card mt-8 rounded-[24px] p-6 sm:p-7">
              <div className="flex items-center gap-2 text-sky-600">
                <Star className="h-4 w-4 fill-sky-400" />
                <span className="text-xs font-medium text-sky-700">
                  Google Profile
                </span>
              </div>
              <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-slate-900">
                {tm.googleTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {tm.googleDescription}
              </p>
              <ButtonLink
                href={siteConfig.socials.googleReview}
                external
                variant="secondary"
                className="mt-5 w-full"
              >
                <span>{tm.googleButton}</span>
                <ExternalLink className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            {verifiedTestimonials.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {verifiedTestimonials.map((item) => (
                  <blockquote
                    key={item.id}
                    className="studio-card flex flex-col justify-between rounded-[24px] p-6 sm:p-7"
                  >
                    <p className="text-base leading-relaxed text-slate-700">
                      &ldquo;{item.quote[language]}&rdquo;
                    </p>
                    <footer className="mt-6 border-t border-slate-200 pt-4">
                      <p className="font-display text-sm font-bold text-slate-900">
                        {item.author}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.role[language]} · {item.company}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              {featuredProjects.map((project, index) => {
                const stack = project.technologies.length > 0 ? project.technologies : project.highlights[language];
                return (
                <Reveal key={project.slug} delay={index * 0.04}>
                  <article className="studio-card flex h-full flex-col justify-between rounded-[22px] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-sky-600">
                          {project.industry[language]}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                          {project.url ? tm.liveBadge : tm.showcaseBadge}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-slate-900">
                        {project.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-500">{project.projectType[language]}</p>

                      <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                        <div>
                          <dt className="text-xs font-semibold text-slate-900">{tm.challengeLabel}</dt>
                          <dd className="mt-0.5 text-slate-600">{project.needs[language][0]}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-slate-900">{tm.solutionLabel}</dt>
                          <dd className="mt-0.5 text-slate-600">{project.solution[language]}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-slate-900">{tm.deliveredLabel}</dt>
                          <dd className="mt-1.5 flex flex-wrap gap-1.5">
                            {project.features[language].slice(0, 3).map((feature) => (
                              <span key={feature} className="rounded-full bg-[#eef0ff] px-2.5 py-0.5 text-xs font-medium text-[#2328d9]">
                                {feature}
                              </span>
                            ))}
                          </dd>
                        </div>
                      </dl>

                      {stack.length > 0 ? (
                        <p className="mt-4 text-xs text-slate-500">
                          <span className="font-semibold">{tm.techLabel}:</span> {stack.join(" · ")}
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
                      <Link
                        href={`/realisations/${project.slug}`}
                        className="text-xs font-semibold text-slate-700 transition hover:text-sky-700"
                      >
                        {content.projects.caseDetails}
                      </Link>
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 transition hover:text-sky-700"
                        >
                          <span>{content.projects.viewLive}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function TechnologySection() {
  const { language } = useLanguage();
  const french = language === "fr";
  const points = [
    {
      title: "Next.js & React",
      text: french
        ? "Des sites et applications web rapides et sur mesure, quand la performance et la flexibilité comptent."
        : "Fast, custom websites and web apps when performance and flexibility matter.",
    },
    {
      title: "WordPress & WooCommerce",
      text: french
        ? "Des sites et boutiques que vous pouvez mettre à jour vous-même, sans toucher au code."
        : "Websites and online stores you can update yourself, without touching code.",
    },
    {
      title: french ? "SEO, analytics & intégrations" : "SEO, analytics & integrations",
      text: french
        ? "Des bases SEO propres, des formulaires, WhatsApp et les outils que votre entreprise utilise déjà."
        : "Clean SEO foundations, contact forms, WhatsApp, and the tools your business already uses.",
    },
  ];

  return (
    <section
      id="technology"
      className="cv-auto border-b border-slate-200 bg-[#f8fafc] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              eyebrow={french ? "Technologies" : "Technology"}
              title={french ? "La technologie est un outil. Votre activité est l'objectif." : "Technology Is the Tool. Your Business Is the Goal."}
              text={
                french
                  ? "Je choisis la technologie adaptée à votre projet, à votre budget et à la façon dont vous voulez gérer votre site, et non l'inverse."
                  : "I choose the technology that fits your project, your budget, and how you want to manage your site, not the other way around."
              }
            />
            <ul className="mt-8 flex flex-wrap items-center gap-5" aria-label={french ? "Technologies utilisées" : "Technologies I use"}>
              {techLogos.map((tech) => (
                <li key={tech.name} title={tech.name} className="h-9 w-9 [&_svg]:h-full [&_svg]:w-full">
                  {tech.svg}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="grid gap-4">
              {points.map((point, index) => (
                <Reveal key={point.title} delay={index * 0.05}>
                  <li className="studio-card rounded-[22px] p-6">
                    <h3 className="font-display text-lg font-bold tracking-tight text-slate-900">{point.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">{point.text}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {verifiedTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-[#ffffff] px-3 py-1 font-mono text-xs text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FaqSection() {
  const { language, content } = useLanguage();
  const f = content.faq;
  const localizedFaq = faqItems.map((item) => ({
    question: item.question[language],
    answer: item.answer[language],
  }));

  return (
    <section
      id="faq"
      className="cv-auto border-b border-slate-200 bg-[#ffffff] py-24 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
          <Reveal>
            <SectionHeader
              eyebrow={f.eyebrow}
              title={f.title}
              text={f.subtitle}
            />
            <div className="mt-8 rounded-2xl border border-slate-200 bg-[#ffffff] p-5">
              <p className="text-sm leading-relaxed text-slate-600">
                {f.quickNote}
              </p>
              <ButtonLink
                href={whatsappUrl()}
                external
                variant="secondary"
                className="mt-4 w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-sky-600" />
                <span>{f.whatsappCta}</span>
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <FaqAccordion items={localizedFaq} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function ContactSection() {
  const { language, content } = useLanguage();
  const c = content.contact;
  const markets = targetMarkets[language];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="cv-auto relative isolate overflow-hidden bg-[#0c0e36] py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#2b2ff0]/15 blur-3xl"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="max-w-xl">
              <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                {c.eyebrow}
              </p>
              <h2
                id="contact-heading"
                className="font-display max-w-lg text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.6rem]"
              >
                {c.title}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                {c.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-300 sm:text-sm">
                {markets.map((market, index) => (
                  <span key={market} className="inline-flex items-center gap-3">
                    {index > 0 ? (
                      <span className="h-1 w-1 rounded-full bg-sky-400/80" aria-hidden="true" />
                    ) : null}
                    {market}
                  </span>
                ))}
              </div>

              <div className="mt-10 border-t border-white/15 pt-7 sm:mt-12 sm:pt-8">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                  {c.directTitle}
                </h3>
                <p className="mt-2 text-sm text-slate-400">{c.directSubtitle}</p>

                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 flex min-h-[5.5rem] items-center justify-between gap-4 rounded-2xl border border-sky-300/25 bg-[#2b2ff0] px-5 py-4 text-white shadow-[0_18px_46px_-24px_rgba(43,47,240,0.8)] transition duration-300 hover:-translate-y-0.5 hover:border-sky-200/50 hover:bg-[#1460ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0e36] motion-reduce:transform-none motion-reduce:transition-none sm:px-6"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium text-blue-100">
                        {c.channels.whatsapp} · {c.channels.whatsappHint}
                      </span>
                      <span className="mt-1 block truncate text-base font-semibold tracking-wide sm:text-lg">
                        {siteConfig.phone}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" aria-hidden="true" />
                </a>

                {!siteConfig.isEmailPlaceholder ? (
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group mt-6 flex w-fit max-w-full items-start gap-3 rounded-sm text-slate-200 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0c0e36]"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        {c.channels.email} · {c.channels.emailHint}
                      </span>
                      <span className="mt-1 block break-all text-sm font-medium underline decoration-white/25 underline-offset-4 transition group-hover:decoration-sky-300 sm:text-base">
                        {siteConfig.email}
                      </span>
                    </span>
                  </a>
                ) : null}

                <nav aria-label={language === "fr" ? "Réseaux sociaux" : "Social profiles"} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-5">
                  {[
                    { label: c.channels.linkedin, value: "Yassine Benazzou", href: siteConfig.socials.linkedin, Icon: LinkedinIcon },
                    { label: c.channels.instagram, value: "@yassine.benazzou", href: siteConfig.socials.instagram, Icon: InstagramIcon },
                  ].map(({ label, value, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label}: ${value} (opens in a new tab)`}
                      className="group inline-flex min-h-10 items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0c0e36]"
                    >
                      <Icon className="h-4 w-4 text-slate-500 transition-colors group-hover:text-sky-300" aria-hidden="true" />
                      <span className="flex flex-col">
                        <span>{label}</span>
                        <span className="text-[11px] text-slate-500 transition-colors group-hover:text-slate-300">
                          {value}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" aria-hidden="true" />
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-1 shadow-[0_32px_90px_-46px_rgba(0,0,0,0.75)] sm:p-2">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
