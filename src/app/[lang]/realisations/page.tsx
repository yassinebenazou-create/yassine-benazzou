import { JsonLd } from "@/components/json-ld";
import { ProjectsArchiveView } from "@/components/sections/projects-views";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const lang = await getLocale();
  return lang === "fr"
    ? createMetadata({
        lang,
        title: "Réalisations & Portfolio Web Design Maroc",
        description:
          "Sites web réalisés par un web designer freelance au Maroc : Montblanc Dental Center, Nutritionniste Agadir, Lux Time Cars, Zayna Pure, Temghid, Gosto Store, Customcar, AtlasQuad et Eleva Design.",
        path: "/realisations",
        keywords: [
          "Web designer Maroc",
          "Développeur web freelance Maroc",
          "Création site web Maroc",
        ],
      })
    : createMetadata({
        lang,
        title: "Web Design Projects & Portfolio Morocco",
        description:
          "Selected websites built by a freelance web designer in Morocco: Montblanc Dental Center, Nutritionniste Agadir, Lux Time Cars, Zayna Pure, Temghid, Gosto Store, Customcar, AtlasQuad, and Eleva Design.",
        path: "/realisations",
        keywords: [
          "Web Designer Morocco",
          "Freelance Web Developer Morocco",
          "Website Development Morocco",
        ],
      });
}

export default async function RealisationsPage() {
  const lang = await getLocale();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: lang === "fr" ? "Accueil" : "Home", href: "/" },
            { name: lang === "fr" ? "Projets" : "Projects", href: "/realisations" },
          ],
          lang,
        )}
      />
      <ProjectsArchiveView />
    </>
  );
}
