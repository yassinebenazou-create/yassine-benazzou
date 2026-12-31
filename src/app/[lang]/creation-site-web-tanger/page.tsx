import { LocalSeoPage } from "@/components/sections/local-seo-page";
import { requireFrench } from "@/i18n/server";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  lang: "fr",
  title: "Création site web Tanger",
  absoluteTitle: "Création Site Web Tanger | Yassine Benazzou",
  description:
    "Création de site web à Tanger pour entreprises, exportateurs, commerces et tourisme : site en français et en anglais, prix indicatifs et délais clairs.",
  path: "/creation-site-web-tanger",
  locale: "fr_MA",
  keywords: ["création site web Tanger", "agence web Tanger", "développeur web Tanger"],
});

export default async function Page() {
  await requireFrench();
  return (
    <LocalSeoPage
      location="Tanger"
      areaServed="Tangier, Morocco"
      path="/creation-site-web-tanger"
      title="Création de site web à Tanger"
      text="Pour les entreprises de Tanger qui vendent au Maroc et à l'étranger : un site rapide, en français et en anglais, qui explique votre activité en quelques secondes."
      collaborationNote="Projets à distance · Tanger"
      approachTitle="Un site utile à vos clients d'ici et d'ailleurs"
      approachText="Je travaille à distance depuis El Jadida, avec un seul interlocuteur et un lien pour suivre l'avancement. Vous validez le design avant le développement."
      projectsTitle="Exemples de sites réalisés au Maroc"
      highlights={[
        "Versions française et anglaise avec leurs propres pages, pour les clients étrangers",
        "Formulaire de devis qui demande la quantité, le pays et le délai",
        "Bouton WhatsApp visible sur chaque page pour les clients locaux",
      ]}
      serviceSlugs={["business-website-development", "ecommerce", "website-redesign"]}
      localUseCases={[
        {
          sector: "Industrie, transport et export",
          need: "Présenter vos capacités, vos certifications et vos zones de livraison à un acheteur étranger qui ne vous connaît pas encore.",
        },
        {
          sector: "Meubles, cuisine et décoration",
          need: "Classer vos modèles par pièce et recevoir une demande de prix par WhatsApp avec le nom du modèle.",
        },
        {
          sector: "Hébergements, restaurants et excursions",
          need: "Donner les prix, l'emplacement et un contact direct aux visiteurs qui arrivent par le port ou l'aéroport.",
        },
      ]}
      relatedProjects={[
        { name: "Temghid", slug: "temghid", industry: "Mobilier et décoration" },
        { name: "AtlasQuad", slug: "atlasquad", industry: "Excursions" },
        { name: "Lux Time Cars", slug: "lux-time-cars", industry: "Location de voitures" },
      ]}
      relatedGuide={{ title: "Guide : site web pour magasin de meubles", href: "/blog/creation-site-web-magasin-meubles-decoration" }}
      faqs={[
        {
          question: "Le site peut-il aussi être en espagnol ?",
          answer:
            "Oui, si vous fournissez les textes traduits ou si nous prévoyons une traduction. Une troisième langue se justifie quand quelqu'un peut répondre à ces clients.",
        },
        {
          question: "Travaillez-vous à Tanger sans y être installé ?",
          answer:
            "Oui, à distance. Les échanges se font par téléphone, visioconférence et WhatsApp, et vous voyez le site avancer sur un lien.",
        },
      ]}
    />
  );
}
