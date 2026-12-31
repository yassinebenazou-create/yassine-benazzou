import { SeoServicePage } from "@/components/sections/seo-service-page";
import { requireFrench } from "@/i18n/server";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  lang: "fr",
  title: "SEO Marrakech",
  absoluteTitle: "SEO Marrakech : Agence ou Consultant Freelance ?",
  description:
    "Référencement SEO à Marrakech pour riads, excursions, cliniques et commerces : langues, Google Maps, saisons et pages à créer pour des demandes directes.",
  path: "/referencement-seo-marrakech",
  locale: "fr_MA",
  keywords: ["SEO Marrakech", "agence SEO Marrakech", "référencement Marrakech"],
});

export default async function Page() {
  await requireFrench();
  return (
    <SeoServicePage
      path="/referencement-seo-marrakech"
      breadcrumb="SEO Marrakech"
      areaServed="Marrakesh, Morocco"
      eyebrow="Référencement naturel — Marrakech"
      title="SEO à Marrakech : recevoir des demandes directes"
      text="Vos clients cherchent en français, en anglais et sur Google Maps, souvent avant d'arriver. Je prépare votre site pour ces recherches."
      answerTitle="Qu'est-ce qui change à Marrakech ?"
      answer="Une partie des clients vit à l'étranger et compare avant le voyage. Il faut donc des pages en français et en anglais, des prix visibles et une fiche Google soignée. Sur les recherches générales, les grandes plateformes occupent beaucoup de place. Visez plutôt une activité et un lieu précis, comme « quad Palmeraie Marrakech »."
      blocksTitle="Ce qui aide une entreprise de Marrakech"
      blocksText="Les priorités changent selon que vos clients sont des voyageurs ou des habitants."
      blocks={[
        {
          title: "Deux langues, deux vraies versions",
          text: "Chaque langue a ses pages, ses titres et ses questions. Un bouton de traduction automatique ne remplace pas une page anglaise bien écrite.",
        },
        {
          title: "Préparer la saison à l'avance",
          text: "Google met du temps à classer une nouvelle page. Publiez vos offres de printemps ou de fin d'année plusieurs mois avant.",
        },
        {
          title: "Google Maps et les avis",
          text: "Une position exacte, des photos récentes et une réponse à chaque avis. Pour un riad dans la médina, expliquez aussi comment arriver à pied.",
        },
        {
          title: "Rassurer avant la réservation",
          text: "Prix, ce qui est inclus, annulation et contact WhatsApp sur la même page. Le visiteur ne doit pas chercher ces réponses ailleurs.",
        },
      ]}
      tables={[
        {
          eyebrow: "Exemples",
          title: "Quelles recherches viser selon votre activité ?",
          text: "Ce sont des exemples de départ. Je vérifie ensuite les volumes et la concurrence.",
          head: ["Activité", "Trop général", "Plus précis"],
          rows: [
            ["Riad ou maison d'hôtes", "Riad Marrakech", "Riad avec piscine chauffée Marrakech médina"],
            ["Excursions", "Excursion Marrakech", "Excursion Ouzoud départ Marrakech prix"],
            ["Clinique ou cabinet", "Dentiste Marrakech", "Implant dentaire Marrakech Guéliz"],
            ["Restaurant", "Restaurant Marrakech", "Rooftop vue Koutoubia dîner"],
            ["Artisan ou décorateur", "Décoration Marrakech", "Zellige sur mesure Marrakech"],
          ],
          note: "Pour un cabinet de santé, le contenu doit rester informatif et respecter les règles de l'Ordre concerné.",
        },
      ]}
      projects={{
        title: "Des sites que j'ai réalisés pour Marrakech",
        items: [
          { name: "AtlasQuad", slug: "atlasquad", note: "Sorties en quad à la Palmeraie, avec réservation par téléphone et WhatsApp." },
          { name: "Montblanc Dental Center", slug: "montblanc-dental-center", note: "Centre dentaire : présentation des soins et prise de contact." },
        ],
      }}
      faqs={[
        {
          question: "Êtes-vous une agence SEO à Marrakech ?",
          answer:
            "Non. Je suis développeur web freelance à El Jadida. Je travaille à distance et j'ai déjà réalisé des sites pour des entreprises de Marrakech.",
        },
        {
          question: "Peut-on passer devant Booking, Viator ou Tripadvisor ?",
          answer:
            "C'est très difficile sur les recherches générales. C'est plus réaliste sur le nom de votre établissement et sur des recherches précises. Le but est de recevoir plus de demandes directes, en plus des plateformes.",
        },
        {
          question: "Combien coûte le SEO à Marrakech ?",
          answer:
            "Je travaille sur devis, après avoir regardé votre site. Pour situer le marché, la page SEO Maroc présente les fourchettes publiées par une agence marocaine en 2026.",
        },
        {
          question: "Faut-il une version espagnole ou allemande ?",
          answer:
            "Commencez par le français et l'anglais. Ajoutez une langue quand vous recevez déjà ces clients et que quelqu'un peut leur répondre.",
        },
      ]}
      links={[
        { label: "Création site web Marrakech", href: "/creation-site-web-marrakech" },
        { label: "Guide site web pour hôtel et riad", href: "/blog/creation-site-web-hotel" },
        { label: "Guide agence d'excursions", href: "/blog/creation-site-web-agence-excursions-maroc" },
      ]}
    />
  );
}
