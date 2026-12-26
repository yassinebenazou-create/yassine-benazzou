import { LocalSeoPage } from "@/components/sections/local-seo-page";
import { requireFrench } from "@/i18n/server";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  lang: "fr",
  title: "Création site web Marrakech",
  absoluteTitle: "Création Site Web Marrakech | Yassine Benazzou",
  description:
    "Création site web à Marrakech pour cliniques, activités touristiques, riads et commerces : site rapide, bilingue français / anglais, réservation WhatsApp.",
  path: "/creation-site-web-marrakech",
  locale: "fr_MA",
  keywords: [
    "Création site web Marrakech",
    "Développeur web Marrakech",
    "Site internet riad Marrakech",
    "Site web clinique Marrakech",
  ],
});

export default async function Page() {
  await requireFrench();
  return (
    <LocalSeoPage
      location="Marrakech"
      areaServed="Marrakech, Morocco"
      path="/creation-site-web-marrakech"
      title="Création de site web à Marrakech"
      text="Sites internet rapides et bilingues pour les cliniques, opérateurs d'excursions, riads et commerces de Marrakech, pensés pour une clientèle locale et internationale qui réserve depuis son téléphone."
      collaborationNote="Projets Livrés à Marrakech · Suivi à Distance"
      approachTitle="Des sites qui transforment les recherches à Marrakech en réservations"
      approachText="À Marrakech, une grande partie de vos futurs clients vous cherche depuis l'étranger ou depuis leur hôtel, sur smartphone. Votre site doit expliquer vos prestations en français et en anglais, rassurer en quelques secondes et ouvrir WhatsApp ou l'appel en un clic. J'ai déjà livré deux projets à Marrakech : le site du Montblanc Dental Center et celui d'Atlas Quad Palmeraie."
      highlights={[
        "Deux sites déjà livrés à Marrakech : une clinique dentaire et un opérateur d'excursions",
        "Pages bilingues français / anglais pour les patients, voyageurs et résidents étrangers",
        "Boutons d'appel, WhatsApp et réservation visibles sur chaque page mobile",
      ]}
      serviceSlugs={["business-website-development", "responsive-web-design", "landing-page"]}
      localUseCases={[
        {
          sector: "Cliniques, cabinets dentaires & praticiens",
          need: "Présenter chaque soin sur une page claire, donner l'adresse, les horaires et un accès direct au rendez-vous, en français et en anglais pour les patients étrangers.",
        },
        {
          sector: "Excursions, quad, montgolfière & activités",
          need: "Montrer les formules, la durée et le point de départ, puis déclencher la réservation par WhatsApp sans passer par une plateforme qui prend une commission.",
        },
        {
          sector: "Riads, maisons d'hôtes & restaurants",
          need: "Mettre en valeur le lieu avec des photos rapides à charger, des informations pratiques et une demande de réservation directe.",
        },
        {
          sector: "Artisans, boutiques & concept stores",
          need: "Afficher un catalogue clair pour les clients de passage et ceux qui commandent depuis l'étranger après leur séjour.",
        },
      ]}
      relatedProjects={[
        { name: "Montblanc Dental Center", slug: "montblanc-dental-center", industry: "Clinique dentaire · Marrakech" },
        { name: "AtlasQuad", slug: "atlasquad", industry: "Excursions · Marrakech" },
        { name: "Nutritionniste Agadir", slug: "nutritionniste-agadir", industry: "Santé & Nutrition · Agadir" },
      ]}
      relatedGuide={{
        title: "Création site web cabinet médical",
        href: "/creation-site-web-cabinet-medical",
      }}
      faqs={[
        {
          question: "Avez-vous déjà réalisé des sites pour des entreprises de Marrakech ?",
          answer:
            "Oui. J'ai réalisé le site du Montblanc Dental Center, avec ses pages de soins et ses accès au rendez-vous, et celui d'Atlas Quad Palmeraie, qui présente les excursions en quad, Can-Am et à dos de chameau avec réservation par téléphone et WhatsApp.",
        },
        {
          question: "Comment se passe un projet à Marrakech alors que vous êtes basé à El Jadida ?",
          answer:
            "Le cadrage se fait par appel ou visioconférence, puis vous suivez l'avancement sur un lien de prévisualisation. Les échanges se font directement avec moi par WhatsApp jusqu'à la mise en ligne.",
        },
        {
          question: "Mon site peut-il être en français et en anglais pour les touristes ?",
          answer:
            "Oui. Chaque page peut exister en français et en anglais, avec une navigation simple et des boutons de contact adaptés aux visiteurs étrangers.",
        },
        {
          question: "Est-ce que le site m'aide à recevoir des réservations sans plateforme ?",
          answer:
            "Oui. Les boutons WhatsApp, l'appel direct et un formulaire court permettent aux clients de vous contacter directement, ce qui complète les plateformes de réservation sans leur verser de commission sur ces demandes.",
        },
        {
          question: "Combien de temps faut-il pour créer un site vitrine à Marrakech ?",
          answer:
            "Comptez en général 2 à 4 semaines pour un site vitrine et 4 à 8 semaines pour une boutique en ligne ou une plateforme sur mesure, selon le nombre de pages et la disponibilité des contenus.",
        },
      ]}
    />
  );
}
