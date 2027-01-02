import { dentalPrices } from "@/data/article-cabinet-dentaire";
import { accountantPrices } from "@/data/article-expert-comptable";
import { priceRangeLabel, weeksLabel } from "@/lib/pricing";

export type AnsweredQuestion = {
  id: string;
  question: string;
  /** Direct answer first: it must make sense on its own, without the rest of the page. */
  answer: string;
  link?: { label: string; href: string };
};

export type QuestionGroup = { id: string; title: string; items: AnsweredQuestion[] };

const price = (id: Parameters<typeof priceRangeLabel>[0], market: "ma" | "fr" = "ma") =>
  priceRangeLabel(id, market, "fr");
const weeks = (id: Parameters<typeof weeksLabel>[0]) => weeksLabel(id, "fr");

/** Questions business owners type into Google before ordering a website (page /questions-frequentes). */
export const questionGroups: QuestionGroup[] = [
  {
    id: "prix",
    title: "Prix et budget",
    items: [
      {
        id: "prix-site-web-maroc",
        question: "Combien coûte un site web au Maroc ?",
        answer: `Chez moi, un site vitrine de 1 à 5 pages coûte de ${price("vitrine")}, une boutique e-commerce de ${price("ecommerce")} et une refonte de ${price("redesign")}. Ce sont des fourchettes indicatives : le devis ferme dépend de vos pages, langues et fonctionnalités.`,
        link: { label: "Voir le guide des prix", href: "/blog/combien-coute-creation-site-web-maroc" },
      },
      {
        id: "site-web-pas-cher",
        question: "Peut-on avoir un site web pas cher au Maroc ?",
        answer: `Oui, si vous commencez petit : une page unique ou un site de quelques pages, avec vos textes et photos déjà prêts. Mon premier prix pour un site vitrine est de ${price("vitrine")}. Avant d'accepter une offre très basse, vérifiez que le nom de domaine et les accès seront bien à votre nom.`,
        link: { label: "Estimer mon budget", href: "/devis" },
      },
      {
        id: "frais-annuels",
        question: "Quels frais faut-il payer chaque année pour un site web ?",
        answer:
          "Deux frais reviennent toujours : le nom de domaine et l'hébergement. La maintenance (mises à jour, sauvegardes, petites modifications) s'ajoute si vous la confiez à un prestataire. Demandez le prix de renouvellement, car il est souvent plus élevé que le prix de la première année.",
        link: { label: "Voir le service maintenance", href: "/services/maintenance-seo" },
      },
      {
        id: "paiement-en-deux-fois",
        question: "Peut-on payer son site web en plusieurs fois ?",
        answer: "Oui, chez moi en deux fois : 50 % pour démarrer le projet, puis 50 % à la livraison du site.",
        link: { label: "Voir les tarifs", href: "/tarifs" },
      },
      {
        id: "prix-france",
        question: "Combien coûte un site web pour une entreprise en France ?",
        answer: `Pour un projet réalisé à distance depuis le Maroc, un site vitrine de 1 à 5 pages coûte de ${price("vitrine", "fr")} et une boutique e-commerce de ${price("ecommerce", "fr")}, à titre indicatif.`,
        link: { label: "Travailler ensemble depuis la France", href: "/creation-site-web-france" },
      },
    ],
  },
  {
    id: "delais",
    title: "Délais et préparation",
    items: [
      {
        id: "delai-creation-site",
        question: "Combien de temps faut-il pour créer un site web ?",
        answer: `Comptez ${weeks("vitrine")} pour un site vitrine de 1 à 5 pages et ${weeks("ecommerce")} pour une boutique e-commerce. Le délai dépend surtout de la vitesse à laquelle les textes, les photos et les validations arrivent.`,
        link: { label: "Voir les étapes d'un projet", href: "/process" },
      },
      {
        id: "que-preparer",
        question: "Que faut-il préparer avant de créer un site web ?",
        answer:
          "Cinq éléments suffisent pour démarrer : votre logo, la liste de vos services ou produits, vos coordonnées, quelques bonnes photos et deux ou trois sites que vous aimez. S'il vous manque quelque chose, nous le voyons ensemble au premier appel.",
        link: { label: "Décrire mon projet", href: "/contact" },
      },
      {
        id: "a-distance",
        question: "Peut-on créer un site web entièrement à distance ?",
        answer:
          "Oui. Nous échangeons par téléphone, visioconférence ou WhatsApp, et vous suivez l'avancement sur un lien de prévisualisation. Si vous êtes à El Jadida, un rendez-vous sur place est aussi possible.",
        link: { label: "Création de site web à El Jadida", href: "/creation-site-web-el-jadida" },
      },
    ],
  },
  {
    id: "choix",
    title: "Quel site choisir",
    items: [
      {
        id: "vitrine-ou-ecommerce",
        question: "Site vitrine ou site e-commerce : lequel choisir ?",
        answer:
          "Choisissez un site vitrine si vos clients vous contactent avant d'acheter (devis, rendez-vous, appel). Choisissez un e-commerce si vos produits ont un prix fixe et peuvent être commandés sans vous parler. Vous pouvez aussi commencer par une vitrine et ajouter la boutique plus tard.",
        link: { label: "Lire le comparatif", href: "/blog/site-vitrine-ou-site-ecommerce-maroc" },
      },
      {
        id: "wordpress-ou-nextjs",
        question: "WordPress ou Next.js : que choisir pour mon entreprise ?",
        answer:
          "WordPress convient si vous voulez modifier vos pages vous-même souvent. Next.js convient si vous voulez un site sur mesure, rapide et sans accumulation d'extensions. Je travaille avec les deux et je vous conseille selon votre besoin.",
        link: { label: "Comprendre Next.js", href: "/blog/pourquoi-choisir-nextjs-site-web-entreprise-rapide-seo" },
      },
      {
        id: "freelance-ou-agence",
        question: "Faut-il choisir un freelance ou une agence web au Maroc ?",
        answer:
          "Un freelance convient à la plupart des sites vitrines, refontes et petites boutiques : vous parlez directement à la personne qui fait le site. Une agence est préférable si vous avez besoin en même temps de vidéo, de branding complet et de grosses campagnes publicitaires.",
        link: { label: "Lire le comparatif", href: "/blog/freelance-ou-agence-web-maroc" },
      },
      {
        id: "instagram-suffit",
        question: "Une page Instagram ou Facebook suffit-elle pour mon activité ?",
        answer:
          "Pour démarrer, oui. Mais ces pages ressortent mal quand un client cherche un service sur Google, et vous dépendez des règles de la plateforme. Un site vous appartient et regroupe vos services, vos prix et votre contact au même endroit.",
        link: { label: "Voir des sites réalisés", href: "/realisations" },
      },
    ],
  },
  {
    id: "domaine-paiement-loi",
    title: "Nom de domaine, paiement et obligations",
    items: [
      {
        id: "domaine-ma-ou-com",
        question: "Nom de domaine .ma ou .com : lequel prendre ?",
        answer:
          "Prenez un .ma si vos clients sont surtout au Maroc, et un .com si vous visez aussi l'étranger. Le .ma est ouvert à tous, mais il faut un contact administratif établi au Maroc. Si votre budget le permet, réservez les deux pour protéger votre nom.",
      },
      {
        id: "proprietaire-du-site",
        question: "Suis-je propriétaire de mon site et de mon nom de domaine ?",
        answer:
          "Avec moi, oui : le nom de domaine, l'hébergement et les accès sont enregistrés au nom de votre entreprise. Avec tout autre prestataire, faites-le écrire dans le devis avant de payer.",
        link: { label: "Poser une question", href: "/contact" },
      },
      {
        id: "paiement-en-ligne",
        question: "Comment accepter le paiement en ligne sur un site au Maroc ?",
        answer:
          "Il faut un contrat de paiement en ligne, le plus souvent avec le CMI par l'intermédiaire de votre banque, ou avec un autre prestataire agréé. Prévoyez vos documents d'entreprise et des conditions de vente visibles sur le site. En attendant, vous pouvez vendre avec le paiement à la livraison.",
        link: { label: "Voir le service e-commerce", href: "/services/ecommerce" },
      },
      {
        id: "shopify-maroc",
        question: "Peut-on utiliser Shopify au Maroc ?",
        answer:
          "Oui, avec le paiement à la livraison. Pour la carte bancaire, Shopify Payments n'est pas proposé au Maroc : il faut un prestataire externe, et Shopify ajoute ses frais sur ces paiements.",
        link: { label: "Lire le comparatif", href: "/blog/creer-boutique-en-ligne-maroc-shopify-woocommerce" },
      },
      {
        id: "loi-09-08-cndp",
        question: "Faut-il déclarer son site web à la CNDP au Maroc ?",
        answer:
          "Si votre site collecte des données personnelles, par exemple avec un formulaire de contact ou des commandes, la loi 09-08 s'applique et le traitement doit être déclaré à la CNDP, ou autorisé dans certains cas. Vérifiez votre situation directement auprès de la CNDP (cndp.ma).",
      },
    ],
  },
  {
    id: "google",
    title: "Être trouvé sur Google et les réseaux",
    items: [
      {
        id: "apparaitre-sur-google",
        question: "Comment faire apparaître mon site sur Google ?",
        answer:
          "Trois étapes de base : ajoutez le site à Google Search Console et envoyez le sitemap, créez votre fiche Google Business Profile, puis publiez des pages qui répondent aux questions de vos clients. Les liens d'autres sites vers le vôtre aident ensuite à gagner des places.",
        link: { label: "Voir le service SEO", href: "/services/maintenance-seo" },
      },
      {
        id: "temps-referencement",
        question: "Combien de temps faut-il pour être bien placé sur Google ?",
        answer:
          "Pour le nom de votre entreprise, cela peut aller vite. Pour une recherche disputée comme « dentiste Casablanca », comptez en général plusieurs mois. Personne ne peut garantir la première place : méfiez-vous de ceux qui la promettent.",
      },
      {
        id: "publicite-facebook-instagram",
        question: "Publicité Facebook et Instagram : quel budget prévoir ?",
        answer:
          "Vous fixez vous-même le budget versé à Meta, et vous pouvez l'arrêter à tout moment. Commencez petit avec plusieurs annonces, gardez celle qui apporte le plus de messages, puis augmentez. La gestion des campagnes se paie à part, sur devis.",
        link: { label: "Calculer votre budget, TVA comprise", href: "/blog/prix-publicite-facebook-instagram-maroc" },
      },
      {
        id: "refonte-sans-perdre-seo",
        question: "Peut-on refaire un site sans perdre sa place sur Google ?",
        answer:
          "Le risque se réduit fortement si l'on garde les pages utiles et si chaque ancienne adresse redirige vers la nouvelle. Une légère variation reste possible les premières semaines.",
        link: { label: "Voir le service refonte", href: "/services/website-redesign" },
      },
    ],
  },
];

export const allQuestions = questionGroups.flatMap((group) => group.items);

/** "Réponse rapide" shown at the top of each blog guide, before the full text. */
export const quickAnswers: Record<string, string> = {
  "combien-coute-creation-site-web-maroc": `Un site vitrine de 1 à 5 pages coûte de ${price("vitrine")}, une boutique e-commerce de ${price("ecommerce")} et une refonte de ${price("redesign")}. Ce sont mes tarifs indicatifs au Maroc, avant devis ferme.`,
  "site-vitrine-ou-site-ecommerce-maroc":
    "Prenez un site vitrine si vos clients demandent un devis ou un rendez-vous avant d'acheter. Prenez un e-commerce si vos produits ont un prix fixe et se commandent directement en ligne.",
  "pourquoi-choisir-nextjs-site-web-entreprise-rapide-seo":
    "Next.js convient à un site d'entreprise sur mesure qui doit être rapide et facile à lire pour Google. Si vous voulez surtout publier et modifier vos pages vous-même, WordPress est souvent plus simple.",
  "comment-choisir-developpeur-web-freelance":
    "Vérifiez trois choses : des sites déjà en ligne que vous pouvez tester sur votre téléphone, un devis écrit avec un périmètre précis, et un nom de domaine enregistré à votre nom.",
  "creation-site-web-hotel":
    "Un bon site d'hôtel ou de riad montre les chambres en belles photos, s'ouvre vite sur mobile, existe en français et en anglais, et garde un bouton de réservation toujours visible. Il complète Booking et les autres plateformes en apportant des réservations directes.",
  "creation-site-web-expert-comptable": `Un site internet pour expert-comptable coûte de ${accountantPrices.smallFr} en France (${accountantPrices.smallMa} au Maroc) pour 1 à 5 pages, en 2 à 3 semaines. Il présente vos missions par type de client, votre équipe et un bouton de rendez-vous.`,
  "creation-site-web-cabinet-dentaire-maroc": `Comptez de ${dentalPrices.small} pour un site de 1 à 5 pages, et de ${dentalPrices.medium} pour 6 à 12 pages. Le site doit informer les patients et faciliter le rendez-vous, sans servir de publicité, car la profession l’interdit au Maroc.`,
  "freelance-ou-agence-web-maroc":
    "Choisissez un freelance pour un site vitrine, une refonte ou une petite boutique, avec un seul interlocuteur. Choisissez une agence si vous avez besoin en même temps de vidéo, de branding et de grandes campagnes publicitaires.",
  "creer-boutique-en-ligne-maroc-shopify-woocommerce": `Choisissez WooCommerce si vous voulez éviter l'abonnement et garder la main sur votre site. Choisissez Shopify pour lancer vite, en sachant que Shopify Payments n'existe pas au Maroc. Une boutique coûte de ${price("ecommerce")} chez moi.`,
  "creation-site-web-magasin-meubles-decoration": `Un catalogue de meubles avec bouton WhatsApp coûte de ${price("vitrine")}, et une boutique avec commande en ligne de ${price("ecommerce")}. Montrez les dimensions, la matière, le prix de départ et les villes livrées.`,
  "creation-site-web-location-voiture-maroc": `Un site de location avec la flotte, les conditions et un bouton WhatsApp coûte de ${price("vitrine")}, en ${weeks("vitrine")}. Affichez le prix par jour, la caution et les lieux de livraison dès la première page.`,
  "creation-site-web-agence-excursions-maroc": `Un site d'excursions avec une page par sortie et la réservation par WhatsApp coûte de ${price("vitrine")}, en ${weeks("vitrine")}. Affichez la durée, le prix, ce qui est inclus et le point de départ.`,
  "prix-site-internet-france": `En France, un site vitrine coûte 3 500 € en prix médian selon le baromètre 2026 de La Fabrique du Net. Chez moi, comptez de ${priceRangeLabel("vitrine", "fr", "fr")} pour 1 à 5 pages, puis quelques euros par mois pour le domaine et l'hébergement.`,
  "creation-site-internet-avocat": `Un site d'avocat de 1 à 5 pages coûte de ${priceRangeLabel("vitrine", "fr", "fr")} chez moi. Le nom de domaine doit contenir votre nom ou celui du cabinet, et vous devez informer le conseil de l'Ordre à l'ouverture du site.`,
  "creation-site-internet-artisan": `Un site d'artisan de 1 à 5 pages coûte de ${priceRangeLabel("vitrine", "fr", "fr")} chez moi, en ${weeks("vitrine")}. Montrez vos chantiers, votre zone et un bouton d'appel sur chaque page.`,
  "prix-publicite-facebook-instagram-maroc":
    "Au Maroc, un clic coûte en général entre 0,80 et 4 DH sur Facebook et Instagram, selon les fourchettes publiées par des agences. Depuis le 1er octobre 2026, Meta ajoute 20 % de TVA si votre compte publicitaire n'a pas d'identifiant fiscal. Vous fixez le budget et vous pouvez l'arrêter à tout moment.",
};
