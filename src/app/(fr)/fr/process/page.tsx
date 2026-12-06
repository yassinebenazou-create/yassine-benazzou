import { JsonLd } from "@/components/json-ld";
import { ProcessView } from "@/components/sections/process-view";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Les Étapes d’un Projet Web",
  absoluteTitle: "Méthode de Création de Site Web | Yassine Benazzou",
  description:
    "Découvrez les étapes d’un projet web : échange initial, définition de la structure et du design, développement, vérifications et mise en ligne.",
  path: "/fr/process",
  language: "fr",
  locale: "fr_FR",
});

export default function FrenchProcessPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", href: "/fr/" },
          { name: "Méthode", href: "/fr/process" },
        ])}
      />
      <ProcessView />
    </>
  );
}
