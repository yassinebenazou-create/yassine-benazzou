import { JsonLd } from "@/components/json-ld";
import { ServicesArchiveView } from "@/components/sections/services-views";
import { getLocale } from "@/i18n/server";
import { services } from "@/data/services";
import { breadcrumbJsonLd, collectionPageJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const lang = await getLocale();
  return lang === "fr"
    ? createMetadata({
        lang,
        title: "Services Site Vitrine, E-commerce & Refonte",
        absoluteTitle: "Création Site Vitrine & E-commerce | Yassine Benazzou",
        description:
          "Services de création site vitrine, création site e-commerce Maroc & France, refonte site internet et SEO Next.js avec un développeur web freelance.",
        path: "/services",
        keywords: [
          "création site vitrine",
          "création site e-commerce",
          "refonte site internet",
          "création site vitrine Maroc",
          "création site e-commerce Maroc",
        ],
      })
    : createMetadata({
        lang,
        title: "Business Website, E-commerce & Redesign Services",
        absoluteTitle: "Website Development & E-commerce Services | Yassine Benazzou",
        description:
          "Business website development, e-commerce stores, website redesigns, and Next.js SEO from a freelance web developer serving Morocco, France, and worldwide.",
        path: "/services",
        keywords: [
          "Website Development Morocco",
          "Business Website Development",
          "E-commerce Website Development",
          "Website Redesign",
        ],
      });
}

export default async function ServicesPage() {
  const lang = await getLocale();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: lang === "fr" ? "Accueil" : "Home", href: "/" },
            { name: "Services", href: "/services" },
          ],
          lang,
        )}
      />
      <JsonLd
        data={collectionPageJsonLd({
          name: lang === "fr" ? "Services de création de site web" : "Website services",
          description:
            lang === "fr"
              ? "Création de site vitrine, boutique e-commerce, landing page, refonte, design responsive, maintenance et SEO."
              : "Business websites, e-commerce stores, landing pages, redesigns, responsive design, maintenance, and SEO.",
          path: "/services",
          lang,
          items: services.map((service) => ({
            name: service.title[lang],
            path: `/services/${service.slug}`,
          })),
        })}
      />
      <ServicesArchiveView />
    </>
  );
}
