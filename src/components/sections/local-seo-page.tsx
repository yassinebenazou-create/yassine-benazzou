import Link from "@/components/localized-link";
import { CheckCircle2, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { PagePhoto } from "@/components/page-photo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import { FinalCta } from "@/components/sections/home-sections";
import { ButtonLink, Container, PageHero, SectionHeader } from "@/components/ui";
import { siteConfig, whatsappUrl } from "@/config/site";
import { services } from "@/data/services";
import { priceRangeLabel, weeksLabel } from "@/lib/pricing";
import { breadcrumbJsonLd, faqJsonLd, localServiceJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

const regionalLinks = [
  { label: "Maroc", href: "/creation-site-web-maroc" },
  { label: "France", href: "/creation-site-web-france" },
  { label: "El Jadida", href: "/creation-site-web-el-jadida" },
  { label: "Casablanca", href: "/creation-site-web-casablanca" },
  { label: "Rabat", href: "/creation-site-web-rabat" },
  { label: "Marrakech", href: "/creation-site-web-marrakech" },
  { label: "Tanger", href: "/creation-site-web-tanger" },
  { label: "Agadir", href: "/creation-site-web-agadir" },
];

export type LocalFaqItem = {
  question: string;
  answer: string;
};

export type LocalUseCase = {
  sector: string;
  need: string;
};

export function LocalSeoPage({
  location,
  areaServed,
  path,
  title,
  text,
  collaborationNote,
  approachTitle,
  approachText,
  highlights,
  serviceSlugs,
  localUseCases,
  relatedProject,
  relatedProjects,
  projectsTitle,
  relatedGuide,
  faqs: pageFaqs,
}: {
  location: string;
  areaServed: string;
  path: string;
  title: string;
  text: string;
  collaborationNote: string;
  approachTitle: string;
  approachText: string;
  highlights: string[];
  serviceSlugs: string[];
  localUseCases: LocalUseCase[];
  relatedProject?: {
    name: string;
    slug: string;
    note: string;
  };
  relatedProjects?: {
    name: string;
    slug: string;
    industry: string;
  }[];
  /** Overrides the project list label when the examples are not from this city. */
  projectsTitle?: string;
  relatedGuide?: {
    title: string;
    href: string;
  };
  faqs: LocalFaqItem[];
}) {
  // Countries take an article in French ("au Maroc", "pour le Maroc"); cities do not ("à Agadir").
  const isCountry = location === "Maroc";
  const inLocation = isCountry ? "au Maroc" : `à ${location}`;
  const forLocation = isCountry ? "le Maroc" : location;

  const breadcrumbs = [
    { name: "Accueil", href: "/" },
    { name: `Création site web ${location}`, href: path },
  ];

  const faqs: LocalFaqItem[] = [
    {
      question: `Combien coûte la création d'un site web ${inLocation} ?`,
      answer: `À titre indicatif, un site vitrine de 1 à 5 pages coûte de ${priceRangeLabel("vitrine", "ma", "fr")} (${weeksLabel("vitrine", "fr")}) et une boutique e-commerce de ${priceRangeLabel("ecommerce", "ma", "fr")} (${weeksLabel("ecommerce", "fr")}). Le devis ferme suit un premier échange.`,
    },
    {
      question: `Agence web ou freelance ${inLocation} : que choisir ?`,
      answer:
        "Je suis développeur freelance, pas une agence : vous parlez directement à la personne qui fait votre site. C'est adapté à un site vitrine, une refonte ou une petite boutique. Pour une vidéo, un branding complet et de grosses campagnes en même temps, une agence sera plus indiquée.",
    },
    ...pageFaqs,
  ];

  const selectedServices = serviceSlugs
    .map((slug) => services.find((item) => item.slug === slug))
    .filter((item): item is (typeof services)[number] => Boolean(item));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs, "fr")} />
      <JsonLd
        data={localServiceJsonLd({
          name: title,
          description: text,
          path,
          areaServed,
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <PageHero eyebrow={`Développeur Web Freelance — ${location}`} title={title} text={text}>
        <ButtonLink href="/contact">
          Demander un devis
        </ButtonLink>
        <ButtonLink href={whatsappUrl()} external variant="secondary">
          <MessageCircle className="h-4 w-4 text-sky-600" />
          <span>WhatsApp · {siteConfig.phone}</span>
        </ButtonLink>
      </PageHero>

      <section className="border-b border-slate-200 bg-[#f8fafc] py-20 sm:py-24">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <PagePhoto path={path} className="mb-14" />
          <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr]">
            <div>
              <SectionHeader
                eyebrow={collaborationNote}
                title={approachTitle}
                text={approachText}
              />

              {relatedProject ? (
                <div className="mt-8 rounded-2xl border border-sky-400/25 bg-sky-600/[0.06] p-5">
                  <p className="text-xs font-medium text-sky-700">
                    Réalisation Portfolio
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {relatedProject.note}
                  </p>
                  <Link
                    href={`/realisations/${relatedProject.slug}`}
                    className="mt-3 inline-flex items-center text-sm font-semibold text-sky-600 hover:text-sky-700"
                  >
                    Voir l&apos;étude de cas {relatedProject.name}
                  </Link>
                </div>
              ) : null}

              {relatedProjects && relatedProjects.length > 0 ? (
                <div className="mt-8 rounded-2xl border border-sky-400/25 bg-sky-600/[0.05] p-5">
                  <p className="text-xs font-medium text-sky-700">
                    {projectsTitle ??
                      (isCountry ? "Études de cas livrées au Maroc" : `Sites réalisés pour ${location}`)}
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    {relatedProjects.map((proj) => (
                      <li key={proj.slug}>
                        <Link
                          href={`/realisations/${proj.slug}`}
                          className="flex items-center justify-between gap-2 text-slate-700 transition hover:text-sky-700"
                        >
                          <span className="font-semibold text-slate-900">{proj.name}</span>
                          <span className="text-xs text-slate-500">{proj.industry}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Consistent Direct Contact & Base Strip */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#ffffff] p-5">
                <p className="text-xs font-medium text-slate-500">
                  Coordonnées directes
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-sky-600" />
                    <span>
                      Studio basé à {siteConfig.city}, Maroc · Projets à distance partout au Maroc
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-sky-600" />
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-slate-900 hover:text-sky-700"
                    >
                      {siteConfig.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Star className="h-4 w-4 shrink-0 text-sky-600" />
                    <a
                      href={siteConfig.socials.googleReview}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-700 underline underline-offset-4 hover:text-sky-700"
                    >
                      Consulter ou laisser un avis Google
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {highlights.map((highlight, idx) => (
                  <div
                    key={highlight}
                    className={cn(
                      "studio-card flex items-start gap-3 rounded-[20px] p-6 text-base font-semibold text-slate-900",
                      idx === 0 && "sm:col-span-2",
                    )}
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-[24px] border border-slate-200 bg-[#ffffff] p-6 sm:p-7">
                <p className="text-xs font-medium text-sky-600">
                  Besoins fréquents — {location}
                </p>
                <div className="mt-4 divide-y divide-white/10">
                  {localUseCases.map((item) => (
                    <div key={item.sector} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="font-display text-base font-bold text-slate-900">
                        {item.sector}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.need}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-[#ffffff] py-20 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Solutions Web"
              title={`Services recommandés pour ${forLocation}`}
              text="Chaque projet est développé avec un code propre, une structure SEO claire et une compatibilité mobile soignée."
            />
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/devis" variant="primary" className="w-full shrink-0 sm:w-fit">
                Estimer mon budget (/devis)
              </ButtonLink>
              <ButtonLink href="/tarifs" variant="secondary" className="w-full shrink-0 sm:w-fit">
                Voir les formules & devis
              </ButtonLink>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
            {selectedServices.map((service, idx) => (
              <div
                key={service.slug}
                className={cn(
                  "studio-card flex flex-col justify-between rounded-[24px] p-7",
                  idx === 0 ? "md:col-span-12 lg:col-span-6" : "md:col-span-6 lg:col-span-3",
                )}
              >
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {service.title.fr}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description.fr}
                  </p>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-flex min-h-10 items-center text-sm font-semibold text-sky-600 hover:text-sky-700"
                >
                  Découvrir ce service
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Location-Specific FAQ Section */}
      <section className="border-b border-slate-200 bg-[#f8fafc] py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
            <div>
              <SectionHeader
                eyebrow={`FAQ — ${location}`}
                title={`Questions fréquentes ${inLocation}`}
                text="Réponses directes sur les délais, la méthode de travail à distance ou sur place et la gestion du site."
              />
              <div className="mt-8 flex flex-wrap gap-2">
                {regionalLinks
                  .filter((item) => item.href !== path)
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-full border border-slate-200 bg-[#ffffff] px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-sky-400/45 hover:text-sky-700"
                    >
                      Création site web {item.label}
                    </Link>
                  ))}
                {relatedGuide ? (
                  <Link
                    href={relatedGuide.href}
                    className="rounded-full border border-sky-400/25 bg-sky-600/10 px-3.5 py-1.5 text-xs font-medium text-sky-700 transition hover:border-sky-400/50 hover:text-sky-700"
                  >
                    {relatedGuide.title}
                  </Link>
                ) : null}
              </div>
            </div>

            <FaqAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
