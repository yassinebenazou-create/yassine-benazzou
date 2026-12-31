import { LocalSeoPage } from "@/components/sections/local-seo-page";
import { requireFrench } from "@/i18n/server";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  lang: "fr",
  title: "Création site web Maroc",
  absoluteTitle: "Création Site Web Maroc | Développeur Web Freelance",
  description:
    "Création de site web au Maroc par un développeur freelance : prix indicatifs en MAD, délais, exemples de sites en ligne et devis pour votre entreprise.",
  path: "/creation-site-web-maroc",
  locale: "fr_MA",
  keywords: [
    "création site web Maroc",
    "développeur web freelance Maroc",
    "freelance création site web Maroc",
    "devis création site web Maroc",
    "création site web pour entreprise au Maroc",
  ],
});

export default async function Page() {
  await requireFrench();
  return (
    <LocalSeoPage
      location="Maroc"
      areaServed="Morocco"
      path="/creation-site-web-maroc"
      title="Création de site web au Maroc par un développeur freelance"
      text="Site vitrine, boutique en ligne ou refonte, sous WordPress ou Next.js. Vous parlez directement à la personne qui crée votre site, partout au Maroc."
      collaborationNote="Partout au Maroc"
      approachTitle="Un site qui explique votre activité et vous apporte des demandes"
      approachText="Travaillez en direct avec un interlocuteur unique, sans couches commerciales, pour concevoir un site rapide, lisible sur mobile et structuré pour Google."
      highlights={[
        "Développement Next.js, React, TypeScript ou WordPress selon votre autonomie",
        "Architecture bilingue français / anglais adaptée au marché marocain et export",
        "Intégration directe WhatsApp (+212 7 02 73 62 93) et formulaire qualifié",
      ]}
      serviceSlugs={["business-website-development", "ecommerce", "maintenance-seo"]}
      localUseCases={[
        {
          sector: "PME & Sociétés de services",
          need: "Présenter clairement l'expertise de l'entreprise, rassurer les décideurs et capter des demandes de devis.",
        },
        {
          sector: "Boutiques & Marques E-commerce",
          need: "Structurer un catalogue clair avec tunnel de commande mobile fluide sous WooCommerce ou Next.js.",
        },
        {
          sector: "Entreprises export & B2B",
          need: "Disposer d'une vitrine bilingue FR/EN rapide et crédible pour convaincre en Europe, au Canada ou aux EAU.",
        },
      ]}
      relatedProjects={[
        { name: "Nutritionniste Agadir", slug: "nutritionniste-agadir", industry: "Santé & Nutrition" },
        { name: "Gosto Store", slug: "gostostore", industry: "E-commerce & Mobilité" },
        { name: "Eleva Design", slug: "eleva-design", industry: "Architecture Intérieure" },
      ]}
      relatedGuide={{
        title: "Comparatif : Freelance ou Agence Web Maroc",
        href: "/blog/freelance-ou-agence-web-maroc",
      }}
      faqs={[
        {
          question: "Comment se déroule la création d'un site web au Maroc à distance ?",
          answer:
            "Nous cadrons vos besoins par téléphone, visioconférence ou WhatsApp, puis vous suivez l'avancement sur un lien de prévisualisation jusqu'à la mise en ligne.",
        },
        {
          question: "Quelle technologie choisir au Maroc : Next.js ou WordPress ?",
          answer:
            "Next.js est idéal pour la vitesse, le SEO technique et une interface sur mesure. WordPress ou WooCommerce convient si vous préférez publier vos pages vous-même.",
        },
        {
          question: "Le site peut-il fonctionner en français et en anglais ?",
          answer:
            "Oui. Chaque langue a ses propres pages, ce qui aide Google et vos clients étrangers à vous trouver.",
        },
        {
          question: "Dans quelles villes du Maroc travaillez-vous ?",
          answer:
            "Je suis basé à El Jadida et j'ai déjà livré des sites pour des entreprises à Casablanca, Marrakech et Agadir. Je travaille à distance partout au Maroc, avec des rendez-vous sur place quand c'est possible.",
        },
      ]}
    />
  );
}
