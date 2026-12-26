export type WhyItem = {
  key: string;
  title: { en: string; fr: string };
  description: { en: string; fr: string };
};

export const whyWorkWithMeItems: WhyItem[] = [
  {
    key: "design",
    title: {
      en: "Bespoke visual craft",
      fr: "Design sur mesure",
    },
    description: {
      en: "Clean layouts tailored to your business so you stand apart from lookalike templates.",
      fr: "Une interface soignée qui démarque votre entreprise des modèles standardisés dès le premier regard.",
    },
  },
  {
    key: "responsive",
    title: {
      en: "Responsive web design everywhere",
      fr: "Design web responsive",
    },
    description: {
      en: "Structured cleanly for mobile phones, tablets, and wide desktop screens so visitors browse comfortably.",
      fr: "Conçu pour smartphones, tablettes et grands écrans afin d'offrir une navigation claire partout.",
    },
  },
  {
    key: "performance",
    title: {
      en: "Built for fast load speeds",
      fr: "Chargement rapide",
    },
    description: {
      en: "Lean code and optimized assets keep pages snapping open and reduce visitor drop-off.",
      fr: "Code propre et médias optimisés pour des pages réactives qui retiennent vos visiteurs.",
    },
  },
  {
    key: "seo",
    title: {
      en: "Clean SEO foundations",
      fr: "Structure SEO propre",
    },
    description: {
      en: "Semantic HTML, crisp metadata, and clean sitemaps built to help search engines index you.",
      fr: "HTML sémantique, balises meta claires et sitemap inclus pour faciliter votre visibilité Google.",
    },
  },
  {
    key: "communication",
    title: {
      en: "Direct founder collaboration",
      fr: "Contact direct, sans intermédiaire",
    },
    description: {
      en: "You talk straight to the person designing and coding your site from scope to launch.",
      fr: "Vous échangez directement avec celui qui conçoit et code votre site, du cadrage au lancement.",
    },
  },
  {
    key: "tailored",
    title: {
      en: "Conversion-first flow",
      fr: "Parcours orienté demandes",
    },
    description: {
      en: "Every section and call to action guides visitors smoothly toward contacting your team.",
      fr: "Chaque bloc et bouton guide naturellement vos visiteurs vers la prise de contact.",
    },
  },
];

export type ProcessStep = {
  step: string;
  title: { en: string; fr: string };
  description: { en: string; fr: string };
};

export const workProcessSteps: ProcessStep[] = [
  {
    step: "01",
    title: {
      en: "Discovery & Strategy",
      fr: "Découverte & Stratégie",
    },
    description: {
      en: "We talk about your business, your customers, and your goals, so the website is built to solve the right problem.",
      fr: "Nous parlons de votre activité, de vos clients et de vos objectifs, pour que le site réponde au bon besoin.",
    },
  },
  {
    step: "02",
    title: {
      en: "Planning & Design",
      fr: "Structure & Design",
    },
    description: {
      en: "I plan the pages and content, then design how your business looks and feels online. You review it before anything is built.",
      fr: "Je prépare la structure des pages et des contenus, puis le design de votre présence en ligne. Vous validez avant le développement.",
    },
  },
  {
    step: "03",
    title: {
      en: "Development",
      fr: "Développement",
    },
    description: {
      en: "I build the website so it is fast, works on every screen, and is easy for your visitors to use. You follow progress on a preview link.",
      fr: "Je développe le site pour qu'il soit rapide, lisible sur tous les écrans et simple à utiliser. Vous suivez l'avancement sur un lien de prévisualisation.",
    },
  },
  {
    step: "04",
    title: {
      en: "Launch & Optimization",
      fr: "Lancement & Optimisation",
    },
    description: {
      en: "We put the site online, test everything, check the SEO basics, and keep improving the experience after launch.",
      fr: "Mise en ligne, tests complets et vérification des bases SEO, puis amélioration de l'expérience après le lancement.",
    },
  },
];

// Verified technologies sourced directly from package.json and existing project configuration
export const verifiedTechnologies = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "WordPress",
  "WooCommerce",
  "Node.js",
  "Laravel",
  "MySQL",
  "MongoDB",
  "Git",
  "Vercel",
];

export const targetMarkets = {
  en: ["Morocco", "France", "Belgium", "Canada", "UAE", "Worldwide"],
  fr: ["Maroc", "France", "Belgique", "Canada", "Émirats Arabes Unis", "International"],
};
