import { JsonLd } from "@/components/json-ld";
import { ProjectsArchiveView } from "@/components/sections/projects-views";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Projets Web & Portfolio",
  absoluteTitle: "Projets Web & Portfolio | Yassine Benazzou",
  description:
    "Découvrez des sites réalisés pour des activités dans la santé, le commerce, l’automobile, le tourisme et l’architecture intérieure.",
  path: "/fr/realisations",
  language: "fr",
  locale: "fr_FR",
});

export default function FrenchProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", href: "/fr/" },
          { name: "Réalisations", href: "/fr/realisations" },
        ])}
      />
      <ProjectsArchiveView />
    </>
  );
}
