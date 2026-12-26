import { LocalSeoPage } from "@/components/sections/local-seo-page";
import { requireFrench } from "@/i18n/server";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  lang: "fr",
  title: "Création site web El Jadida",
  absoluteTitle: "Création Site Web El Jadida | Yassine Benazzou",
  description:
    "Création site web El Jadida par un développeur freelance sur place : site vitrine, boutique e-commerce, design responsive et rendez-vous direct.",
  path: "/creation-site-web-el-jadida",
  locale: "fr_MA",
  keywords: [
    "Création site web El Jadida",
    "Développeur web freelance Maroc",
    "Développeur web au Maroc",
    "Création site internet professionnel",
  ],
});

export default async function Page() {
  await requireFrench();
  return (
    <LocalSeoPage
      location="El Jadida"
      areaServed="El Jadida, Morocco"
      path="/creation-site-web-el-jadida"
      title="Création de site web à El Jadida"
      text="Basé à El Jadida, j'aide les entreprises locales, cabinets et commerçants à lancer un site web rapide qui transforme leur visibilité locale en vrais contacts."
      collaborationNote="Studio Basé à El Jadida · Proximité Directe"
      approachTitle="Votre développeur web de proximité à El Jadida"
      approachText="Passer d'une simple page Instagram ou Facebook à un site web professionnel permet aux clients d'El Jadida et de la région de vous trouver sur Google et de vous contacter facilement."
      highlights={[
        "Rencontres directes possibles à El Jadida et suivi rapide par WhatsApp",
        "Site vitrine clair pour commerces, cabinets, restaurants et services locaux",
        "Structure technique SEO adaptée aux recherches locales à El Jadida",
      ]}
      serviceSlugs={["business-website-development", "responsive-web-design", "maintenance-seo"]}
      localUseCases={[
        {
          sector: "Cabinets médicaux & professions libérales",
          need: "Inspirer confiance aux patients d'El Jadida avec des horaires clairs, une présentation des soins et un accès direct à la prise de rendez-vous.",
        },
        {
          sector: "Restaurants, cafés & commerces locaux",
          need: "Offrir une vitrine mobile immédiate avec menu ou catalogue, localisation et bouton WhatsApp en un clic.",
        },
        {
          sector: "Artisans, BTP & prestataires Doukkala",
          need: "Remplacer le bouche-à-oreille uniquement hors ligne par un site crédible capable de recevoir des demandes de devis.",
        },
        {
          sector: "Hôtels, maisons d'hôtes & activités touristiques",
          need: "Attirer les visiteurs de la Cité portugaise et du littoral avec des pages bilingues, des photos rapides à charger et une réservation directe.",
        },
        {
          sector: "Entreprises industrielles & sous-traitants",
          need: "Présenter des références, des certifications et des capacités de production à des acheteurs de la région de Jorf Lasfar ou d'ailleurs, avec un formulaire de demande de devis.",
        },
        {
          sector: "Écoles, centres de formation & cours particuliers",
          need: "Présenter les programmes, les horaires et les tarifs, et recevoir les inscriptions ou demandes d'information des familles et des étudiants.",
        },
      ]}
      relatedProjects={[
        { name: "Montblanc Dental Center", slug: "montblanc-dental-center", industry: "Clinique dentaire · Marrakech" },
        { name: "Nutritionniste Agadir", slug: "nutritionniste-agadir", industry: "Santé & Nutrition · Agadir" },
        { name: "Eleva Design", slug: "eleva-design", industry: "Architecture intérieure · Casablanca" },
      ]}
      relatedGuide={{
        title: "Création site web cabinet médical",
        href: "/creation-site-web-cabinet-medical",
      }}
      faqs={[
        {
          question: "Pouvons-nous nous rencontrer directement à El Jadida pour discuter du projet ?",
          answer:
            "Oui. Comme le studio est basé à El Jadida, nous pouvons organiser un rendez-vous sur place pour cadrer votre projet avant le démarrage.",
        },
        {
          question: "J'ai déjà une page Instagram ou Facebook, pourquoi créer un site web ?",
          answer:
            "Les réseaux sociaux dépendent d'un algorithme et ne ressortent pas bien sur Google. Un site vous appartient et capte les clients qui cherchent vos services sur Google.",
        },
        {
          question: "Assurez-vous la maintenance technique après la mise en ligne ?",
          answer:
            "Oui. Je reste disponible pour les mises à jour de contenu, l'ajout de nouvelles pages et le suivi technique dans la durée.",
        },
        {
          question: "Combien de temps faut-il pour créer un site web à El Jadida ?",
          answer:
            "Comptez en général 2 à 4 semaines pour un site vitrine et 4 à 8 semaines pour une boutique en ligne ou une plateforme sur mesure, selon le nombre de pages et la disponibilité des contenus.",
        },
        {
          question: "Travaillez-vous aussi avec Azemmour, Sidi Bennour et les environs ?",
          answer:
            "Oui. J'accompagne les entreprises d'El Jadida et de toute la région Doukkala, avec des rendez-vous sur place quand c'est possible et un suivi à distance par WhatsApp et visioconférence.",
        },
        {
          question: "Est-ce que vous m'aidez à apparaître sur Google Maps à El Jadida ?",
          answer:
            "Oui. En plus du site, je peux vous guider pour créer ou compléter votre fiche d'établissement Google, afin qu'elle reprenne les mêmes nom, adresse et téléphone que votre site.",
        },
      ]}
    />
  );
}
