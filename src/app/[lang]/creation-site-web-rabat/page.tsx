import { LocalSeoPage } from "@/components/sections/local-seo-page";
import { requireFrench } from "@/i18n/server";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  lang: "fr",
  title: "Création site web Rabat",
  absoluteTitle: "Création Site Web Rabat | Freelance ou Agence Web ?",
  description:
    "Création de site web à Rabat, Salé et Témara : prix indicatifs, délais et accompagnement direct par un développeur freelance, sans intermédiaire.",
  path: "/creation-site-web-rabat",
  locale: "fr_MA",
  keywords: ["création site web Rabat", "agence web Rabat", "développeur web Rabat"],
});

export default async function Page() {
  await requireFrench();
  return (
    <LocalSeoPage
      location="Rabat"
      areaServed="Rabat, Morocco"
      path="/creation-site-web-rabat"
      title="Création de site web à Rabat"
      text="Pour les cabinets, bureaux d'études, associations et commerces de Rabat, Salé et Témara : un site clair, avec un seul interlocuteur du début à la fin."
      collaborationNote="Projets à distance · Rabat, Salé, Témara"
      approachTitle={"Vous cherchez une agence web à Rabat\u00a0? Comparez d'abord"}
      approachText="Je suis développeur freelance à El Jadida et je travaille à distance avec Rabat. Demandez deux ou trois devis, comparez ce qui est compris, puis visitez les sites déjà en ligne de chacun."
      projectsTitle="Exemples de sites réalisés au Maroc"
      highlights={[
        "Un devis écrit qui précise les pages, les délais et ce qui est compris",
        "Appels en visioconférence et lien pour suivre le site pendant sa création",
        "Nom de domaine et accès au nom de votre structure",
      ]}
      serviceSlugs={["business-website-development", "website-redesign", "maintenance-seo"]}
      localUseCases={[
        {
          sector: "Cabinets, bureaux d'études et conseil",
          need: "Présenter vos domaines, vos références et votre équipe à un client qui vérifie votre sérieux avant un rendez-vous ou un appel d'offres.",
        },
        {
          sector: "Associations, écoles et formations",
          need: "Publier les programmes, les dates et les documents, avec une inscription simple.",
        },
        {
          sector: "Showrooms et commerces d'Agdal, Hay Riad, Salé et Témara",
          need: "Montrer les produits, l'adresse et les horaires, puis recevoir les demandes par WhatsApp.",
        },
      ]}
      relatedProjects={[
        { name: "Eleva Design", slug: "eleva-design", industry: "Architecture intérieure" },
        { name: "Temghid", slug: "temghid", industry: "Mobilier et décoration" },
        { name: "Montblanc Dental Center", slug: "montblanc-dental-center", industry: "Clinique dentaire" },
      ]}
      relatedGuide={{ title: "Guide : freelance ou agence web au Maroc", href: "/blog/freelance-ou-agence-web-maroc" }}
      faqs={[
        {
          question: "Vous déplacez-vous à Rabat ?",
          answer:
            "Le projet se fait à distance, par téléphone, visioconférence et WhatsApp. Si une rencontre est utile, nous en parlons au premier appel.",
        },
        {
          question: "Peut-on refaire un ancien site institutionnel ou associatif ?",
          answer:
            "Oui. Je liste d'abord les pages et les documents à garder, puis chaque ancienne adresse est redirigée vers la nouvelle pour limiter la perte de visites.",
        },
      ]}
    />
  );
}
