import { JsonLd } from "@/components/json-ld";
import { ProjectsArchiveView } from "@/components/sections/projects-views";
import { projects } from "@/data/projects";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata, pageJsonLd } from "@/lib/seo";

export async function generateMetadata() {
  const lang = await getLocale();
  return lang === "fr"
    ? createMetadata({
        lang,
        title: "Réalisations & Portfolio Web Design Maroc",
        description:
          "Sites web réalisés par un développeur freelance au Maroc : clinique dentaire, nutritionniste, e-commerce, automobile, tourisme et architecture intérieure.",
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
          "Websites built by a freelance developer in Morocco: a dental clinic, a nutritionist, online stores, car services, tourism, and interior architecture.",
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
        data={pageJsonLd({
          type: "CollectionPage",
          name: lang === "fr" ? "Réalisations" : "Projects",
          path: "/realisations",
          lang,
          items: projects.map((item) => ({ name: item.name, path: `/realisations/${item.slug}` })),
        })}
      />
      <ProjectsArchiveView />
    </>
  );
}
