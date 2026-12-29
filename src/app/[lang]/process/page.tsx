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
          "Les quatre étapes de votre projet web, du premier appel au lancement : découverte, structure et design, développement, puis mise en ligne et optimisation.",
        path: "/process",
      })
    : createMetadata({
        lang,
        title: "Our Web Project Process",
        absoluteTitle: "Web Design & Development Process | Yassine Benazzou",
        description:
          "The four steps of your web project, from first call to launch: discovery and strategy, planning and design, development, then launch and optimization.",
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
