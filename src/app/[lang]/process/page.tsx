import { JsonLd } from "@/components/json-ld";
import { ProcessView } from "@/components/sections/process-view";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const lang = await getLocale();
  return lang === "fr"
    ? createMetadata({
        lang,
        title: "Méthode de Projet Web",
        absoluteTitle: "Méthode de Conception & Développement Web | Yassine Benazzou",
        description:
          "Les étapes d'un projet de site web avec un développeur freelance : cadrage de vos objectifs, design, développement, optimisation SEO et mise en ligne.",
        path: "/process",
      })
    : createMetadata({
        lang,
        title: "Our Web Project Process",
        absoluteTitle: "Web Design & Development Process | Yassine Benazzou",
        description:
          "How a website project runs with a freelance developer: discovery of your goals, design, development, SEO and speed optimization, then launch and support.",
        path: "/process",
      });
}

export default async function ProcessPage() {
  const lang = await getLocale();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: lang === "fr" ? "Accueil" : "Home", href: "/" },
            { name: lang === "fr" ? "Processus" : "Process", href: "/process" },
          ],
          lang,
        )}
      />
      <ProcessView />
    </>
  );
}
