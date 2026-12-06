import { ContactPageView } from "@/components/sections/contact-page-view";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact & Devis de Projet Web",
  description:
    "Contactez Yassine Benazzou, développeur web freelance basé au Maroc, pour présenter votre projet de site et demander un devis.",
  path: "/fr/contact",
  language: "fr",
  locale: "fr_FR",
});

export default function FrenchContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", href: "/fr/" },
          { name: "Contact", href: "/fr/contact" },
        ])}
      />
      <ContactPageView />
    </>
  );
}
