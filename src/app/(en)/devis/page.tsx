import { JsonLd } from "@/components/json-ld";
import { DevisPageView } from "@/components/sections/devis-view";
import { devisFaqs } from "@/data/devis";
import { breadcrumbJsonLd, createMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Website Project Budget Estimator",
  absoluteTitle: "Website Project Budget Estimator | Yassine Benazzou",
  description:
    "Get an indicative budget and timeline for a business website, e-commerce store, redesign, or custom Next.js project for Morocco or remote work.",
  path: "/devis",
  language: "en",
  keywords: [
    "devis création site web Maroc",
    "estimer prix site web",
    "tarif création site web Maroc",
    "prix création site web",
    "simulateur devis site internet",
  ],
});

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Quote Estimator", href: "/devis" },
];

export default function DevisPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={serviceJsonLd({
          name: "Website Project Budget Estimator (Morocco & France)",
          description:
            "An indicative budget estimator for a business website, e-commerce store, redesign, or custom Next.js project in Morocco or for remote work.",
          path: "/devis",
        })}
      />
      <JsonLd data={faqJsonLd(devisFaqs.en)} />
      <DevisPageView />
    </>
  );
}
