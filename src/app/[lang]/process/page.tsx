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
          "Découvrez les étapes d'un projet web : cadrage, design, développement, optimisation et mise en ligne.",
        path: "/process",
      })
    : createMetadata({
        lang,
        title: "Our Web Project Process",
        absoluteTitle: "Web Design & Development Process | Yassine Benazzou",
        description:
          "See how a web project moves from discovery and design through development, optimization, and launch.",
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
