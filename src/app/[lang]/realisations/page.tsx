import { JsonLd } from "@/components/json-ld";
import { ProjectsArchiveView } from "@/components/sections/projects-views";
import { getLocale } from "@/i18n/server";
import { projects } from "@/data/projects";
import { breadcrumbJsonLd, collectionPageJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const lang = await getLocale();
  return lang === "fr"
    ? createMetadata({
        lang,
        title: "Réalisations & Portfolio Web Design Maroc",
        description:
          "Sites web réalisés au Maroc par un web designer freelance : santé, location de voitures, boutiques e-commerce, tourisme et architecture.",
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
          "Websites built by a freelance web designer in Morocco for a dental clinic, a nutritionist, a car rental company, e-commerce brands, tourism, and architecture.",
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
      <JsonLd
        data={collectionPageJsonLd({
          name: lang === "fr" ? "Réalisations web" : "Website projects",
          description:
            lang === "fr"
              ? "Sites web et concepts réalisés par Yassine Benazzou, développeur web freelance au Maroc."
              : "Websites and concepts built by Yassine Benazzou, freelance web developer in Morocco.",
          path: "/realisations",
          lang,
          items: projects.map((project) => ({
            name: project.name,
            path: `/realisations/${project.slug}`,
          })),
        })}
      />
      <ProjectsArchiveView />
    </>
  );
}
