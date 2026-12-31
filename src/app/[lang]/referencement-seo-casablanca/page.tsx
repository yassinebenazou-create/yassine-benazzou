import { SeoServicePage } from "@/components/sections/seo-service-page";
import { requireFrench } from "@/i18n/server";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  lang: "fr",
  title: "SEO Casablanca",
  absoluteTitle: "SEO Casablanca : Agence ou Consultant Freelance ?",
  description:
    "Référencement SEO à Casablanca : viser les bons quartiers et les bons services, prix du marché en MAD et questions à poser à une agence SEO.",
  path: "/referencement-seo-casablanca",
  locale: "fr_MA",
  keywords: ["SEO Casablanca", "agence SEO Casablanca", "référencement Casablanca"],
});

export default async function Page() {
  await requireFrench();
  return (
    <SeoServicePage
      path="/referencement-seo-casablanca"
      breadcrumb="SEO Casablanca"
      areaServed="Casablanca, Morocco"
      eyebrow="Référencement naturel — Casablanca"
      title="SEO à Casablanca : gagner sur les recherches qui comptent"
      text="À Casablanca, beaucoup d'entreprises visent les mêmes mots. Je vous aide à choisir des recherches plus précises, puis à créer les pages qui y répondent."
      answerTitle="Par où commencer à Casablanca ?"
      answer="Ne visez pas d'abord « avocat Casablanca » ou « meuble Casablanca ». Choisissez un service précis et une zone que vous servez vraiment, par exemple « architecte d'intérieur bureau Casablanca » ou « location voiture aéroport Mohammed V ». Il y a moins de recherches, mais la personne sait ce qu'elle veut."
      blocksTitle="Quatre actions utiles pour une entreprise casablancaise"
      blocksText="Elles se font dans cet ordre, car chacune prépare la suivante."
      blocks={[
        {
          title: "Une page par service, pas une page pour tout",
          text: "Un acheteur qui cherche une prestation précise doit arriver sur la page de cette prestation, avec des exemples et un moyen de vous joindre.",
        },
        {
          title: "Les quartiers où vous êtes vraiment",
          text: "Maârif, Anfa, Sidi Maârouf ou Aïn Sebaâ : citez une zone si vous y avez une adresse, des clients ou une livraison. Des pages copiées avec un autre nom de quartier n'aident personne.",
        },
        {
          title: "Une fiche Google complète",
          text: "Même adresse et même téléphone que sur le site, bonne catégorie, horaires exacts et photos récentes. Demandez un avis après chaque prestation réussie.",
        },
        {
          title: "Des preuves pour les clients professionnels",
          text: "Références, réalisations, délais et documents utiles. En B2B, le site est souvent vérifié avant le premier appel.",
        },
      ]}
      tables={[
        {
          eyebrow: "Avant de signer",
          title: "Agence SEO à Casablanca : cinq questions à poser",
          text: "Posez-les à chaque prestataire, y compris à moi.",
          head: ["Question", "Bonne réponse", "Signal d'alerte"],
          rows: [
            ["À qui appartiennent les comptes ?", "Search Console, statistiques et domaine à votre nom", "Les accès restent chez le prestataire"],
            ["Quelles pages seront créées ?", "Une liste écrite, avec les sujets", "« On s'occupe de tout » sans détail"],
            ["Quel résultat promettez-vous ?", "Un travail précis et des objectifs suivis", "Première place garantie en 30 jours"],
            ["Quelle est la durée du contrat ?", "Une durée claire et une sortie simple", "Reconduction automatique cachée"],
            ["Que se passe-t-il si j'arrête ?", "Vous gardez le site et les textes", "Les pages disparaissent"],
          ],
        },
        {
          eyebrow: "Budget",
          title: "Quel budget SEO prévoir à Casablanca ?",
          text: "Voici les fourchettes publiées en 2026 par l'agence Kolonell, hors TVA.",
          head: ["Niveau", "Prix par mois", "Engagement annoncé"],
          rows: [
            ["SEO local", "3 000 à 5 000 MAD", "6 mois"],
            ["PME", "5 000 à 9 000 MAD", "6 à 12 mois"],
            ["Avancé", "9 000 à 15 000 MAD", "12 mois"],
          ],
          note: "Ce ne sont pas mes prix. Je travaille sur devis, après avoir regardé votre site.",
        },
      ]}
      projects={{
        title: "Des sites que j'ai réalisés pour Casablanca",
        items: [
          { name: "Eleva Design", slug: "eleva-design", note: "Architecture intérieure : galerie de projets et demande de devis." },
          { name: "Lux Time Cars", slug: "lux-time-cars", note: "Location de voitures : flotte, livraison et réservation, en français et en anglais." },
          { name: "Temghid", slug: "temghid", note: "Mobilier en ligne, avec un showroom à Casablanca et la livraison au Maroc." },
        ],
      }}
      faqs={[
        {
          question: "Êtes-vous une agence SEO à Casablanca ?",
          answer:
            "Non. Je suis développeur web freelance à El Jadida et je travaille à distance avec Casablanca. Vous avez un seul interlocuteur, de l'analyse à la mise en ligne des pages.",
        },
        {
          question: "Peut-on être visible à Casablanca sans adresse dans la ville ?",
          answer:
            "Oui dans les résultats classiques, avec une page qui explique comment vous servez la ville. C'est plus difficile sur Google Maps, où la distance compte.",
        },
        {
          question: "Combien de pages faut-il pour commencer ?",
          answer:
            "Commencez par vos trois à cinq services les plus rentables. Il vaut mieux cinq pages complètes que cinquante pages presque identiques.",
        },
        {
          question: "Pouvez-vous travailler sur un site WordPress existant ?",
          answer:
            "Oui. Je regarde d'abord la vitesse, les extensions et les pages déjà connues de Google, puis je vous dis s'il faut corriger ou refaire.",
        },
      ]}
      links={[
        { label: "Création site web Casablanca", href: "/creation-site-web-casablanca" },
        { label: "Freelance ou agence web", href: "/blog/freelance-ou-agence-web-maroc" },
      ]}
    />
  );
}
