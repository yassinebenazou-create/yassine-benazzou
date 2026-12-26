import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { FinalCta } from "@/components/sections/home-sections";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { pricingPlansByLocale } from "@/data/pricing";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const copy = {
  en: {
    homeCrumb: "Home",
    crumb: "Pricing",
    eyebrow: "Investment & Scope",
    title: "Custom Quotes Matched to Your Scope",
    text: "Every engagement starts with a discovery call so deliverables, timeline, and pricing stay transparent from day one.",
    primaryCta: "Request Your Project Quote",
    secondaryCta: "Open Interactive Quote Estimator",
    recommended: "Recommended for Growth",
    planCta: (name: string) => `Request Quote for ${name}`,
  },
  fr: {
    homeCrumb: "Accueil",
    crumb: "Tarifs",
    eyebrow: "Investissement & Périmètre",
    title: "Des Devis sur Mesure, Adaptés à Votre Projet",
    text: "Chaque collaboration commence par un appel découverte pour que les livrables, le planning et le prix restent transparents dès le premier jour.",
    primaryCta: "Demander un Devis pour Votre Projet",
    secondaryCta: "Ouvrir le Simulateur de Devis",
    recommended: "Recommandé pour la Croissance",
    planCta: (name: string) => `Demander un devis : ${name}`,
  },
};

export async function generateMetadata() {
  const lang = await getLocale();
  return lang === "fr"
    ? createMetadata({
        lang,
        title: "Tarifs Création Site Web & Devis",
        description:
          "Prix d'un site web au Maroc et en France : site vitrine, boutique e-commerce ou plateforme bilingue. Chaque projet reçoit un devis clair après un premier appel.",
        path: "/tarifs",
        keywords: [
          "tarif création site web Maroc",
          "prix site vitrine",
          "prix site web Maroc",
          "Création site web Maroc",
        ],
      })
    : createMetadata({
        lang,
        title: "Business Website Pricing & Custom Quotes",
        description:
          "Website pricing in Morocco and abroad for business sites, e-commerce stores, and bilingual platforms. Every project gets a clear quote after a first call.",
        path: "/tarifs",
        keywords: [
          "Business Website Development",
          "Website Development Morocco",
          "Création site web Maroc",
        ],
      });
}

export default async function PricingPage() {
  const lang = await getLocale();
  const c = copy[lang];
  const pricingPlans = pricingPlansByLocale[lang];
  const breadcrumbs = [
    { name: c.homeCrumb, href: "/" },
    { name: c.crumb, href: "/tarifs" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs, lang)} />
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        text={c.text}
      >
        <ButtonLink href="/contact">
          {c.primaryCta}
        </ButtonLink>
        <ButtonLink href="/devis" variant="secondary">
          {c.secondaryCta}
        </ButtonLink>
      </PageHero>

      <section className="bg-[#f8fafc] py-20 sm:py-24">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          {/* Asymmetrical Bento Pricing Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {pricingPlans.map((plan, index) => (
              <article
                key={plan.name}
                className={cn(
                  "studio-card relative flex h-full flex-col rounded-[26px] p-7 sm:p-9",
                  index === 1
                    ? "border-sky-400/45 lg:col-span-12"
                    : "lg:col-span-6",
                  index === 1 && "lg:order-first",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    {plan.recommended ? (
                      <span className="mb-3 inline-flex rounded-full border border-sky-400/30 bg-sky-600/10 px-3 py-1 text-xs font-medium text-sky-700">
                        {c.recommended}
                      </span>
                    ) : null}
                    <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                      {plan.name}
                    </h2>
                  </div>
                  <p className="text-base font-semibold text-sky-600">
                    {plan.price}
                  </p>
                </div>

                <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                  {plan.description}
                </p>

                <ul
                  className={cn(
                    "mt-7 flex-1 gap-3 border-t border-slate-200 pt-6 text-sm text-slate-700",
                    index === 1 ? "grid sm:grid-cols-2 lg:grid-cols-3" : "space-y-3",
                  )}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <ButtonLink href="/contact" className="mt-8 w-full sm:w-fit">
                  {c.planCta(plan.name)}
                </ButtonLink>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
