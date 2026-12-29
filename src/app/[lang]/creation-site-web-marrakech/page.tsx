import { LocalSeoPage } from "@/components/sections/local-seo-page";
import { requireFrench } from "@/i18n/server";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  lang: "fr",
  title: "Création site web Marrakech",
  absoluteTitle: "Création Site Web Marrakech | Yassine Benazzou",
  description:
    "Création de site web à Marrakech pour riads, excursions, cliniques et commerces : prix indicatifs, délais et exemples de sites déjà en ligne à Marrakech.",
  path: "/creation-site-web-marrakech",
  locale: "fr_MA",
  keywords: ["création site web Marrakech", "agence web Marrakech", "développeur web Marrakech"],
});

export default async function Page() {
  await requireFrench();
  return (
    <LocalSeoPage
      location="Marrakech"
      areaServed="Marrakech, Morocco"
      path="/creation-site-web-marrakech"
      title="Création de site web à Marrakech"
      text="Des sites clairs et rapides pour les riads, agences d'excursions, cliniques et commerces de Marrakech, en français et en anglais."
      collaborationNote="Projets à distance · Marrakech"
      approachTitle="Deux sites déjà en ligne pour des clients de Marrakech"
      approachText="J'ai réalisé le site d'une clinique dentaire et celui d'une agence de sorties en quad à Marrakech. Vous pouvez les ouvrir sur votre téléphone avant de me contacter."
      highlights={[
        "Site en français et en anglais pour vos clients locaux et vos visiteurs étrangers",
        "Demande de réservation ou de rendez-vous par téléphone, formulaire ou WhatsApp",
        "Pages légères pour les voyageurs qui cherchent depuis leur téléphone",
      ]}
      serviceSlugs={["business-website-development", "ecommerce", "website-redesign"]}
      localUseCases={[
        {
          sector: "Riads, hôtels et maisons d'hôtes",
          need: "Montrer les chambres en belles photos et recevoir des réservations directes, en complément de Booking et des autres plateformes.",
        },
        {
          sector: "Excursions, quad et activités",
          need: "Présenter chaque formule avec sa durée et son prix, puis permettre de réserver en un message WhatsApp.",
        },
        {
          sector: "Cliniques, cabinets et centres de soins",
          need: "Expliquer les soins simplement et donner un accès direct à la prise de rendez-vous.",
        },
      ]}
      relatedProjects={[
        { name: "Montblanc Dental Center", slug: "montblanc-dental-center", industry: "Clinique dentaire, Marrakech" },
        { name: "AtlasQuad", slug: "atlasquad", industry: "Excursions en quad, Marrakech" },
      ]}
      relatedGuide={{
        title: "Guide : site web pour hôtel et riad",
        href: "/blog/creation-site-web-hotel",
      }}
      faqs={[
        {
          question: "Avez-vous déjà travaillé avec des entreprises de Marrakech ?",
          answer:
            "Oui. Montblanc Dental Center (clinique dentaire) et AtlasQuad (excursions en quad) sont deux sites en ligne que j'ai réalisés pour des entreprises de Marrakech.",
        },
        {
          question: "Êtes-vous basé à Marrakech ?",
          answer:
            "Non, je suis basé à El Jadida. Le projet se suit par téléphone, visioconférence et WhatsApp, avec un lien pour voir le site avancer.",
        },
        {
          question: "Peut-on avoir un site en français et en anglais pour les touristes ?",
          answer:
            "Oui. Les deux langues ont chacune leurs propres pages, ce qui aide vos visiteurs étrangers à vous trouver et à vous comprendre.",
        },
      ]}
    />
  );
}
