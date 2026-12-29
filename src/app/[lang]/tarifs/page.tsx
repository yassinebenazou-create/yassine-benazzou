import { CheckCircle2 } from "lucide-react";
import { AnswerList } from "@/components/answer-list";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { FinalCta } from "@/components/sections/home-sections";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { planPriceRange, pricingPlansByLocale } from "@/data/pricing";
import { reassuranceItems } from "@/data/reassurance";
import { getLocale } from "@/i18n/server";
import { formatPriceRange } from "@/lib/pricing";
import { breadcrumbJsonLd, createMetadata, faqJsonLd, pricingJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

const copy = {
  en: {
    homeCrumb: "Home",
    crumb: "Pricing",
    eyebrow: "Investment & Scope",
    title: "Website Prices in Morocco, Matched to Your Scope",
    text: "Indicative ranges for Morocco (MAD) and for France and abroad (EUR). Your fixed quote follows a discovery call.",
    abroad: "France & abroad",
    primaryCta: "Request Your Project Quote",
    secondaryCta: "Open Interactive Quote Estimator",
    recommended: "Recommended for Growth",
    planCta: (name: string) => `Request Quote for ${name}`,
  },
  fr: {
    homeCrumb: "Accueil",
    crumb: "Tarifs",
    eyebrow: "Investissement & Périmètre",
    title: "Tarifs de Création de Site Web au Maroc",
    text: "Fourchettes indicatives pour le Maroc (MAD) et pour la France et l'international (EUR). Le devis ferme suit un appel découverte.",
    abroad: "France & international",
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
        title: "Tarifs Création Site Web & Devis sur Mesure",
        description:
          "Tarifs de création de site web au Maroc en MAD et en EUR : fourchettes indicatives pour site vitrine, site bilingue et boutique e-commerce, puis devis ferme.",
        path: "/tarifs",
        keywords: [
          "tarif création site web Maroc",
          "prix site vitrine",
          "Création site web Maroc",
        ],
      })
    : createMetadata({
        lang,
        title: "Business Website Pricing & Custom Quotes",
        description:
          "Website prices in Morocco (MAD) and abroad (EUR): indicative ranges for business sites, bilingual sites, and e-commerce stores, then a fixed quote.",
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
      <JsonLd
        data={pricingJsonLd(
          pricingPlans.map((plan) => ({
            name: plan.name,
            description: plan.description,
            ma: planPriceRange(plan, "ma"),
            fr: planPriceRange(plan, "fr"),
          })),
          lang,
        )}
      />
      <JsonLd data={faqJsonLd(reassuranceItems[lang])} />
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
                  <div className="text-base font-semibold text-sky-600">
                    {(["ma", "fr"] as const).map((market) => {
                      const { min, max } = planPriceRange(plan, market);
                      return (
                        <p key={market} className={market === "fr" ? "mt-1 text-sm" : undefined}>
                          {market === "fr" ? `${c.abroad} : ` : null}
                          {formatPriceRange([min, max], market, lang)}
                        </p>
                      );
                    })}
                  </div>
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

          <h2 className="font-display mb-6 mt-16 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {lang === "fr" ? "Avant de signer, vous vous demandez peut-être" : "Questions you may have before signing"}
          </h2>
          <AnswerList items={reassuranceItems[lang]} />
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
