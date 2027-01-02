import type { LocalizedText } from "@/data/projects";

export type ServiceIconKey =
  | "monitor"
  | "shopping"
  | "rocket"
  | "refresh"
  | "smartphone"
  | "shield"
  | "megaphone";

export type Service = {
  slug: string;
  legacySlugs?: string[];
  number: string;
  title: LocalizedText;
  eyebrow: LocalizedText;
  description: LocalizedText;
  seoDescription: LocalizedText;
  pageSpecificContent?: {
    heading: LocalizedText;
    body: LocalizedText;
    checkpoints: { en: string[]; fr: string[] };
  };
  benefits: { en: string[]; fr: string[] };
  features: { en: string[]; fr: string[] };
  icon: ServiceIconKey;
  /** Not in the quote estimator: the page sends visitors to the contact form instead. */
  quoteOnly?: boolean;
};

export const services: Service[] = [
  {
    slug: "business-website-development",
    legacySlugs: ["site-vitrine", "developpement-web"],
    number: "01",
    title: {
      en: "Business Website Development",
      fr: "Création de Site Internet Professionnel",
    },
    eyebrow: {
      en: "Credibility & Leads",
      fr: "Site Vitrine & Acquisition",
    },
    description: {
      en: "Custom business websites built with Next.js or WordPress to clarify your offer and bring qualified inquiries.",
      fr: "Création de site vitrine sur mesure avec Next.js ou WordPress pour rassurer vos clients et recevoir des demandes.",
    },
    seoDescription: {
      en: "Business website development in Morocco and worldwide. Custom Next.js or WordPress sites built for credibility, fast load speeds, and client leads.",
      fr: "Création de site internet professionnel au Maroc : sites vitrines sur mesure, rapides et optimisés SEO pour générer des prospects qualifiés.",
    },
    benefits: {
      en: ["Immediate buyer trust", "Clear contact paths", "Tailored brand system"],
      fr: ["Confiance immédiate", "Parcours contact direct", "Design sur mesure"],
    },
    features: {
      en: [
        "Custom UI/UX layout",
        "Conversion-focused copy structure",
        "Form & WhatsApp integration",
        "Fast Next.js or WordPress build",
        "Clean SEO heading hierarchy",
        "Mobile & desktop polish",
      ],
      fr: [
        "Architecture UI/UX sur mesure",
        "Structure orientée prise de contact",
        "Formulaire & bouton WhatsApp",
        "Développement Next.js ou WordPress",
        "Structure sémantique SEO",
        "Affichage soigné sur tous écrans",
      ],
    },
    icon: "monitor",
  },
  {
    slug: "ecommerce",
    legacySlugs: [],
    number: "02",
    title: {
      en: "E-commerce Stores",
      fr: "Création de Boutique E-commerce",
    },
    eyebrow: {
      en: "Online Revenue",
      fr: "Ventes en Ligne",
    },
    description: {
      en: "Streamlined online stores built for fast mobile browsing and confident checkout.",
      fr: "Des boutiques en ligne rapides conçues pour fluidifier l'achat sur mobile et rassurer vos clients.",
    },
    seoDescription: {
      en: "E-commerce website development for brands in Morocco and internationally. Clear product catalogs, mobile checkout, and WooCommerce or Next.js builds.",
      fr: "Développement de boutique e-commerce au Maroc : catalogue structuré, commande mobile fluide et intégration WooCommerce ou Next.js.",
    },
    benefits: {
      en: ["Frictionless checkout", "Clear catalog filters", "Simple stock control"],
      fr: ["Achat fluide sur mobile", "Catalogue clair et filtrable", "Gestion simple des stocks"],
    },
    features: {
      en: [
        "Product pages built to convert",
        "Clean cart & checkout flow",
        "Payment & shipping setup",
        "Order & inventory control",
        "E-commerce SEO basics",
        "WooCommerce or Next.js build",
      ],
      fr: [
        "Fiches produits structurées",
        "Panier et commande simplifiés",
        "Paiement et livraison configurés",
        "Suivi des commandes et stocks",
        "Bases SEO e-commerce",
        "Solution WooCommerce ou Next.js",
      ],
    },
    icon: "shopping",
  },
  {
    slug: "landing-page",
    legacySlugs: [],
    number: "03",
    title: {
      en: "Campaign Landing Pages",
      fr: "Design de Landing Page",
    },
    eyebrow: {
      en: "Launches & Ads",
      fr: "Campagnes & Lancements",
    },
    description: {
      en: "Focused single-page sites designed for ad campaigns and launches where every click matters.",
      fr: "Des pages dédiées à vos campagnes publicitaires et lancements pour convertir chaque visite en prospect.",
    },
    seoDescription: {
      en: "Professional landing page design built for ad campaigns and product launches. Fast loading, sharp messaging, and mobile-ready lead capture.",
      fr: "Création de landing page orientée conversion pour vos campagnes et lancements. Message clair, chargement rapide et formulaire mobile.",
    },
    pageSpecificContent: {
      heading: {
        en: "A landing page built around one campaign goal",
        fr: "Une landing page construite autour d'un objectif de campagne",
      },
      body: {
        en: "A campaign page should continue the promise visitors saw in an advert, email, or product launch. Its structure can answer the questions that matter before someone takes the next step, without sending visitors through an unrelated site menu. The page content is planned around the offer and audience you provide, with any proof or claims kept accurate and verifiable.",
        fr: "Une page de campagne doit prolonger la promesse présentée dans une publicité, un e-mail ou un lancement produit. Sa structure répond aux questions utiles avant le passage à l'action, sans disperser les visiteurs dans un menu sans rapport. Le contenu est organisé selon l'offre et le public que vous présentez, avec des preuves et des affirmations exactes et vérifiables.",
      },
      checkpoints: {
        en: [
          "Match the headline and first screen to the campaign message and audience.",
          "Place benefits, verified proof, and answers to common objections in a clear reading order.",
          "Make the primary form or contact action easy to use on mobile and ready for analytics events.",
        ],
        fr: [
          "Aligner le titre et le premier écran sur le message de campagne et son public.",
          "Présenter les bénéfices, les preuves vérifiées et les réponses aux objections dans un ordre clair.",
          "Faciliter l'utilisation du formulaire ou du contact sur mobile et préparer le suivi des événements analytiques.",
        ],
      },
    },
    benefits: {
      en: ["Sharp above-the-fold pitch", "Distraction-free flow", "Rapid load for paid ads"],
      fr: ["Accroche directe dès l'écran", "Parcours sans distraction", "Chargement rapide"],
    },
    features: {
      en: [
        "Clear offer framing",
        "Proof & FAQ pacing",
        "Lead form & direct CTAs",
        "Thumb-friendly mobile buttons",
        "Lightweight smooth motion",
        "Analytics event readiness",
      ],
      fr: [
        "Message d'offre limpide",
        "Rythme preuve & FAQ",
        "Formulaire & CTA visibles",
        "Boutons tactiles optimisés",
        "Animations légères",
        "Prête pour le suivi publicitaire",
      ],
    },
    icon: "rocket",
  },
  {
    slug: "website-redesign",
    legacySlugs: [],
    number: "04",
    title: {
      en: "Website Redesigns",
      fr: "Refonte de Site Web",
    },
    eyebrow: {
      en: "Modern Positioning",
      fr: "Modernisation & Clarté",
    },
    description: {
      en: "Rebuild a slow or dated site into a crisp platform that wins customer trust and more leads.",
      fr: "Remplacez un site lent ou daté par une vitrine claire qui inspire confiance et attire plus de clients.",
    },
    seoDescription: {
      en: "Professional website redesign service in Morocco. Modernize outdated sites for faster speed, cleaner mobile UX, and stronger search positioning.",
      fr: "Refonte de site internet professionnel au Maroc : modernisation du design, amélioration de la vitesse mobile et préservation du SEO.",
    },
    pageSpecificContent: {
      heading: {
        en: "Redesign the experience while protecting useful pages",
        fr: "Refondre l'expérience tout en protégeant les pages utiles",
      },
      body: {
        en: "A redesign starts by understanding what the current site already does well and where visitors get stuck. Before changing navigation or page layouts, review the existing URLs and the content people rely on. This gives the new design a clear structure and helps preserve useful search entry points when pages move or are consolidated.",
        fr: "Une refonte commence par l'analyse de ce que le site actuel fait déjà bien et des endroits où les visiteurs rencontrent des difficultés. Avant de modifier la navigation ou les mises en page, il faut examiner les URL existantes et les contenus utiles. Cette étape donne une structure claire au nouveau design et aide à préserver les entrées de recherche pertinentes lorsque des pages sont déplacées ou regroupées.",
      },
      checkpoints: {
        en: [
          "Inventory current pages and decide which URLs, content, and search entry points should remain.",
          "Prioritize navigation, mobile readability, and the key actions visitors need to complete.",
          "Map changed URLs to their closest replacement and check redirects before launch.",
        ],
        fr: [
          "Inventorier les pages et décider quelles URL, quels contenus et quelles entrées SEO conserver.",
          "Prioriser la navigation, la lisibilité mobile et les actions principales des visiteurs.",
          "Associer chaque URL modifiée à son remplacement le plus proche et vérifier les redirections avant la mise en ligne.",
        ],
      },
    },
    benefits: {
      en: ["Sharper brand impression", "Cleaner mobile UX", "Faster page speed"],
      fr: ["Image plus crédible", "Expérience mobile fluide", "Temps de chargement réduits"],
    },
    features: {
      en: [
        "Messaging & UX review",
        "Custom visual refresh",
        "Mobile responsiveness fix",
        "Speed & performance upgrade",
        "SEO link preservation",
        "Zero-downtime rollout",
      ],
      fr: [
        "Audit UX et clarté du message",
        "Nouvelle direction visuelle",
        "Refonte complète sur mobile",
        "Gain net en vitesse",
        "Préservation des liens SEO",
        "Mise en ligne sans coupure",
      ],
    },
    icon: "refresh",
  },
  {
    slug: "responsive-web-design",
    legacySlugs: ["wordpress"],
    number: "05",
    title: {
      en: "Responsive Web Design",
      fr: "Design Web Responsive",
    },
    eyebrow: {
      en: "Mobile to Desktop",
      fr: "Mobile & Desktop",
    },
    description: {
      en: "Precision interfaces engineered to read cleanly and work smoothly on every viewport size.",
      fr: "Des interfaces nettes pensées pour une lecture confortable sur smartphone, tablette et ordinateur.",
    },
    seoDescription: {
      en: "Responsive web design in Morocco and abroad. Mobile-first UI systems engineered for crisp readability, accessibility, and fast browsing.",
      fr: "Web designer freelance au Maroc spécialisé en design web responsive : interfaces mobiles fluides, contrastées et accessibles.",
    },
    benefits: {
      en: ["Consistent layout clarity", "Thumb-ready controls", "High visual contrast"],
      fr: ["Lisibilité constante", "Boutons adaptés au pouce", "Contraste visuel élevé"],
    },
    features: {
      en: [
        "Mobile-first grid system",
        "Strong typographic contrast",
        "Accessible touch targets",
        "Cross-browser QA",
        "Optimized media sizing",
        "Reusable React components",
      ],
      fr: [
        "Grille pensée mobile-first",
        "Contraste typographique affirmé",
        "Zones cliquables accessibles",
        "Vérification multi-navigateurs",
        "Médias allégés par écran",
        "Composants React réutilisables",
      ],
    },
    icon: "smartphone",
  },
  {
    slug: "maintenance-seo",
    legacySlugs: ["seo-performance"],
    number: "06",
    title: {
      en: "Website Maintenance & SEO",
      fr: "Référencement SEO & Maintenance Web",
    },
    eyebrow: {
      en: "Speed & Visibility",
      fr: "Stabilité & Google",
    },
    description: {
      en: "Technical upkeep and clean SEO structure so your site stays fast, safe, and searchable.",
      fr: "Suivi technique fiable et bases SEO propres pour garder un site rapide, sûr et visible sur Google.",
    },
    seoDescription: {
      en: "Website maintenance and technical SEO services in Morocco. Structured metadata, sitemap hygiene, speed tuning, and bilingual EN/FR search foundations.",
      fr: "Référencement SEO au Maroc et maintenance de site web : corrections techniques, vitesse, contenus qui répondent aux recherches et suivi régulier.",
    },
    benefits: {
      en: ["Stronger search hygiene", "Consistent uptime", "Bilingual EN / FR structure"],
      fr: ["Meilleure indexation Google", "Site fiable dans la durée", "Structure bilingue EN / FR"],
    },
    features: {
      en: [
        "Metadata & structured data",
        "Sitemap & robots hygiene",
        "Asset & speed tuning",
        "Content & page updates",
        "Dependency updates",
        "Bilingual EN / FR SEO",
      ],
      fr: [
        "Balises meta & données structurées",
        "Sitemap et indexation propres",
        "Optimisation vitesse et images",
        "Ajouts de contenus et pages",
        "Mises à jour de sécurité",
        "Structuration SEO EN / FR",
      ],
    },
    icon: "shield",
  },
  {
    slug: "publicite-facebook-instagram",
    legacySlugs: ["facebook-instagram-ads", "meta-ads"],
    number: "07",
    title: {
      en: "Facebook & Instagram Ads",
      fr: "Publicité Facebook & Instagram",
    },
    eyebrow: {
      en: "Paid Reach",
      fr: "Meta Ads & Demandes",
    },
    description: {
      en: "Ad campaigns set up and followed in Meta Ads Manager, to bring messages, calls, or orders to your business.",
      fr: "Des campagnes créées et suivies dans le gestionnaire de publicités Meta, pour recevoir des messages, des appels ou des commandes.",
    },
    seoDescription: {
      en: "Facebook and Instagram Ads management in Morocco: audience, ad creatives, WhatsApp or website campaigns, Meta Pixel setup, and clear reporting.",
      fr: "Publicité Facebook et Instagram au Maroc : ciblage, visuels, campagnes WhatsApp ou site web, pixel Meta et suivi clair de vos résultats.",
    },
    pageSpecificContent: {
      heading: {
        en: "An ad works better with the right page behind it",
        fr: "Une bonne publicité a besoin d'une bonne page",
      },
      body: {
        en: "An ad brings a visitor for a few seconds. If the page is slow or the price is hard to find, that visit is lost. I work on both sides: the campaign, and the page or WhatsApp message people land on.",
        fr: "Une publicité vous amène un visiteur pour quelques secondes. Si la page est lente ou si le prix est introuvable, la visite est perdue. Je travaille des deux côtés : la campagne, et la page ou le message WhatsApp qui accueille le client.",
      },
      checkpoints: {
        en: [
          "One clear goal per campaign: messages, leads, sales, or visits",
          "Several ads tested, then the budget moves to the best one",
          "Ad account, page, and pixel kept in your name",
        ],
        fr: [
          "Un seul objectif par campagne : messages, demandes, ventes ou visites",
          "Plusieurs annonces testées, puis le budget va vers la meilleure",
          "Compte publicitaire, page et pixel gardés à votre nom",
        ],
      },
    },
    benefits: {
      en: ["You set the budget", "Target by city and interest", "Results you can read"],
      fr: ["Vous fixez le budget", "Ciblage par ville et intérêt", "Des résultats lisibles"],
    },
    features: {
      en: [
        "Campaign goal and audience",
        "Ad text, images, and short videos",
        "WhatsApp, form, or website campaigns",
        "Meta Pixel setup on your site",
        "Follow-up and budget adjustments",
        "Simple report: spend, messages, cost per lead",
      ],
      fr: [
        "Objectif de campagne et audience",
        "Textes, visuels et vidéos courtes",
        "Campagnes vers WhatsApp, formulaire ou site",
        "Installation du pixel Meta sur votre site",
        "Suivi et réglage du budget",
        "Compte rendu simple : dépenses, messages, coût par demande",
      ],
    },
    icon: "megaphone",
    quoteOnly: true,
  },
];

export function getService(slug: string) {
  return services.find(
    (service) => service.slug === slug || service.legacySlugs?.includes(slug),
  );
}

export function getAllServiceSlugs(): string[] {
  return services.flatMap((service) => [service.slug, ...(service.legacySlugs ?? [])]);
}
