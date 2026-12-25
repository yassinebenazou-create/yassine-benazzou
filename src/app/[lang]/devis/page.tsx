import { JsonLd } from "@/components/json-ld";
import { DevisPageView } from "@/components/sections/devis-view";
import { devisFaqs } from "@/data/devis";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";

export async function generateMetadata() {
  const lang = await getLocale();
  return lang === "fr"
    ? createMetadata({
        lang,
        title: "Devis Création Site Web Maroc & France",
        absoluteTitle: "Devis Création Site Web Maroc & France | Yassine Benazzou",
        description:
          "Estimez votre budget en MAD (Maroc) ou EUR (France à distance) : simulateur de devis création site web vitrine, e-commerce ou Next.js avec délais indicatifs.",
        path: "/devis",
        keywords: [
          "devis création site web Maroc",
          "estimer prix site web",
          "tarif création site web Maroc",
          "prix création site web",
          "simulateur devis site internet",
        ],
      })
    : createMetadata({
        lang,
        title: "Website Quote Estimator for Morocco & France",
        absoluteTitle: "Website Quote Estimator (MAD & EUR) | Yassine Benazzou",
        description:
          "Estimate your website budget in MAD (Morocco) or EUR (France and remote): an indicative quote for business sites, e-commerce, or Next.js builds with timelines.",
        path: "/devis",
        keywords: [
          "website quote Morocco",
          "website cost estimator",
          "website development pricing",
          "Next.js website quote",
        ],
      });
}

export default async function DevisPage() {
  const lang = await getLocale();
  const breadcrumbs = [
    { name: lang === "fr" ? "Accueil" : "Home", href: "/" },
    { name: lang === "fr" ? "Simulateur de Devis" : "Quote Estimator", href: "/devis" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs, lang)} />
      <JsonLd
        data={
          lang === "fr"
            ? serviceJsonLd({
                name: "Simulateur de Devis Création Site Web (Maroc & France)",
                description:
                  "Outil d'estimation indicative pour la création de site vitrine, boutique e-commerce, refonte et application Next.js au Maroc (MAD) et en France à distance (EUR).",
                path: "/devis",
                lang,
              })
            : serviceJsonLd({
                name: "Website Quote Estimator (Morocco & France)",
                description:
                  "Indicative estimate tool for business websites, e-commerce stores, redesigns, and Next.js applications in Morocco (MAD) and remote for France (EUR).",
                path: "/devis",
                lang,
              })
        }
      />
      <JsonLd data={faqJsonLd(devisFaqs[lang])} />
      <DevisPageView />
    </>
  );
}
