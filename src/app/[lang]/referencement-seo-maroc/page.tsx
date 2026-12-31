import { SeoServicePage } from "@/components/sections/seo-service-page";
import { optionConfigs } from "@/data/devis";
import { requireFrench } from "@/i18n/server";
import { formatPriceRange } from "@/lib/pricing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  lang: "fr",
  title: "SEO Maroc",
  absoluteTitle: "SEO Maroc : Consultant Freelance ou Agence SEO ?",
  description:
    "Référencement SEO au Maroc : ce que comprend le travail, prix du marché en MAD, délais et choix entre une agence SEO et un consultant freelance.",
  path: "/referencement-seo-maroc",
  locale: "fr_MA",
  keywords: ["SEO Maroc", "agence SEO Maroc", "consultant SEO Maroc", "référencement naturel Maroc"],
});

const seoOption = optionConfigs.find((option) => option.id === "seoPerf")!;
const seoSetupPrice = formatPriceRange(seoOption.pricing.ma, "ma", "fr");

export default async function Page() {
  await requireFrench();
  return (
    <SeoServicePage
      path="/referencement-seo-maroc"
      breadcrumb="SEO Maroc"
      areaServed="Morocco"
      eyebrow="Référencement naturel — Maroc"
      title="SEO au Maroc : être trouvé par vos clients sur Google"
      text="Je corrige votre site, puis je crée les pages qui répondent à ce que vos clients cherchent. Vous parlez directement à la personne qui fait le travail."
      answerTitle="Réponse rapide"
      answer="Le SEO sert à faire apparaître votre site quand un client cherche votre service sur Google. Il repose sur trois choses : un site rapide que Google peut lire, une page utile par service et par ville, et des preuves de confiance comme les avis et les liens. Comptez plusieurs mois sur une recherche disputée. Personne ne peut garantir la première place."
      blocksTitle="Ce que comprend le référencement"
      blocksText="Le contenu exact est écrit dans le devis, selon l'état de votre site."
      blocks={[
        {
          title: "Un point de départ clair",
          text: "Je regarde les pages que Google connaît, les recherches où vous apparaissez déjà et les erreurs qui bloquent. Vous recevez une liste de priorités.",
        },
        {
          title: "Un site propre et rapide",
          text: "Titres, descriptions, liens internes, plan du site, images allégées et affichage sur téléphone. C'est la base avant d'écrire de nouvelles pages.",
        },
        {
          title: "Des pages qui répondent",
          text: "Une page par service important, avec le prix ou une fourchette, les étapes et les questions que vos clients posent vraiment.",
        },
        {
          title: "Un suivi que vous comprenez",
          text: "Vous voyez les clics, les recherches et les pages qui progressent dans Google Search Console, avec un compte à votre nom.",
        },
      ]}
      tables={[
        {
          eyebrow: "Prix",
          title: "Combien coûte le SEO au Maroc ?",
          text: "Le prix dépend du nombre de services, de villes et de langues, et de la concurrence.",
          head: ["Prestation", "Prix", "Pour qui"],
          rows: [
            ["Base SEO d'un nouveau site, chez moi", seoSetupPrice, "Vous créez ou refaites votre site avec moi"],
            ["Correction ou suivi d'un site existant, chez moi", "Sur devis", "Vous avez déjà un site"],
            ["Forfait mensuel en agence", "3 000 à 15 000 MAD HT par mois", "Vous visez plusieurs villes ou un secteur disputé"],
            ["Audit SEO en agence", "5 000 à 20 000 MAD", "Vous voulez un diagnostic complet avant d'investir"],
          ],
          note: "Les prix d'agence viennent d'un guide publié en 2026 par l'agence Kolonell pour Casablanca. Les autres prestataires peuvent être en dehors de ces fourchettes.",
        },
        {
          eyebrow: "Comparer",
          title: "Agence SEO ou consultant freelance ?",
          text: "Les deux peuvent convenir. Le bon choix dépend de la taille du projet.",
          head: ["Votre situation", "Freelance", "Agence"],
          rows: [
            ["Site d'une PME ou d'un commerce", "Adapté, avec un seul interlocuteur", "Possible, souvent avec un forfait mensuel"],
            ["Correction technique et nouvelles pages", "Adapté, la même personne corrige et écrit", "Adapté"],
            ["Plusieurs pays, beaucoup de contenus et relations presse", "Limité par le temps d'une personne", "Plus indiqué, avec une équipe"],
          ],
        },
      ]}
      faqs={[
        {
          question: "Combien de temps faut-il pour voir des résultats ?",
          answer:
            "Pour le nom de votre entreprise, cela peut aller vite. Pour une recherche disputée comme « avocat Casablanca », comptez en général plusieurs mois. Une recherche précise, avec un service et une ville, progresse souvent plus tôt.",
        },
        {
          question: "Pouvez-vous garantir la première page de Google ?",
          answer:
            "Non. Google décide seul de son classement. Méfiez-vous d'une promesse de première place en 30 jours. Je m'engage sur le travail à faire, écrit dans le devis.",
        },
        {
          question: "SEO ou publicité Google : par quoi commencer ?",
          answer:
            "La publicité apporte des visites tout de suite et s'arrête avec le budget. Le SEO est plus lent, mais les pages restent. Si vous avez besoin de clients cette semaine, commencez par la publicité et construisez le SEO en parallèle.",
        },
        {
          question: "Faut-il écrire en français, en arabe ou en anglais ?",
          answer:
            "Écrivez dans la langue que vos clients tapent dans Google. Le français suffit à beaucoup d'entreprises. L'anglais est utile pour le tourisme et l'export. Chaque langue doit avoir ses propres pages.",
        },
        {
          question: "Mon site n'apparaît pas du tout sur Google. Pourquoi ?",
          answer:
            "Tapez « site: » suivi de votre nom de domaine dans Google. Si rien ne sort, le site est peut-être trop récent, bloqué par un réglage ou mal relié. C'est la première chose que je vérifie.",
        },
      ]}
      links={[
        { label: "Service SEO et maintenance", href: "/services/maintenance-seo" },
        { label: "Création site web Maroc", href: "/creation-site-web-maroc" },
      ]}
    />
  );
}
