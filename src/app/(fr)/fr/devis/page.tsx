import { JsonLd } from "@/components/json-ld";
import { DevisPageView } from "@/components/sections/devis-view";
import { devisFaqs } from "@/data/devis";
import { breadcrumbJsonLd, createMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Estimation de Devis pour Site Web",
  absoluteTitle: "Devis Création Site Web Maroc & France | Yassine Benazzou",
  description:
    "Estimez votre budget en MAD ou EUR pour un site vitrine, un e-commerce, une refonte ou un projet Next.js. Les délais et montants sont indicatifs.",
  path: "/fr/devis",
  language: "fr",
  locale: "fr_FR",
});

export default function FrenchQuotePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", href: "/fr/" },
          { name: "Simulateur de devis", href: "/fr/devis" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: "Simulateur de devis pour création de site web",
          description:
            "Outil d’estimation indicative pour la création de sites vitrines, boutiques e-commerce et projets web sur mesure au Maroc ou à distance.",
          path: "/fr/devis",
          language: "fr",
        })}
      />
      <JsonLd data={faqJsonLd(devisFaqs.fr)} />
      <DevisPageView />
    </>
  );
}
