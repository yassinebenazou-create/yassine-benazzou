import { JsonLd } from "@/components/json-ld";
import { ServicesArchiveView } from "@/components/sections/services-views";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Création de Sites Web & Services",
  absoluteTitle: "Création de Sites Web & Services | Yassine Benazzou",
  description:
    "Création de sites professionnels, boutiques e-commerce, landing pages et refontes avec un développeur web freelance au Maroc.",
  path: "/fr/services",
  language: "fr",
  locale: "fr_FR",
});

export default function FrenchServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", href: "/fr/" },
          { name: "Services", href: "/fr/services" },
        ])}
      />
      <ServicesArchiveView />
    </>
  );
}
