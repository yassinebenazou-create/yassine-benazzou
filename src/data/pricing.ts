import type { Locale } from "@/i18n/config";

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  recommended?: boolean;
  features: string[];
};

const pricingPlansEn: PricingPlan[] = [
  {
    name: "Business Website",
    price: "Custom Quote",
    description:
      "For small companies and professionals ready for a fast, credible online presence.",
    features: [
      "Custom UI layout matched to your brand",
      "Conversion-focused core pages",
      "Tested from 360px mobile to wide desktop",
      "Clean metadata & technical SEO base",
      "Lead form & WhatsApp quick action",
      "Live launch & handover support",
    ],
  },
  {
    name: "Bilingual Growth Site",
    price: "Custom Quote",
    description:
      "For brands targeting local and international markets with EN / FR architecture.",
    recommended: true,
    features: [
      "Bespoke studio design direction",
      "Bilingual EN / FR structure",
      "Clear conversion copy & user flow",
      "Speed & image optimization",
      "Smooth accessible CSS & UI transitions",
      "Sitemap, Open Graph & search readiness",
    ],
  },
  {
    name: "E-commerce Store",
    price: "Custom Quote",
    description:
      "For brands selling online with clear product pages and simple order control.",
    features: [
      "Clean product & category catalog",
      "Thumb-friendly cart & mobile checkout",
      "Payment & shipping configuration",
      "Order & stock management",
      "E-commerce SEO essentials",
    ],
  },
];

const pricingPlansFr: PricingPlan[] = [
  {
    name: "Site Vitrine Professionnel",
    price: "Devis sur mesure",
    description:
      "Pour les petites entreprises et les professionnels qui veulent une présence en ligne rapide et crédible.",
    features: [
      "Mise en page sur mesure, fidèle à votre marque",
      "Pages essentielles pensées pour la conversion",
      "Testé du mobile 360 px au grand écran",
      "Métadonnées propres & base SEO technique",
      "Formulaire de contact & accès WhatsApp rapide",
      "Mise en ligne & accompagnement à la prise en main",
    ],
  },
  {
    name: "Site Bilingue de Croissance",
    price: "Devis sur mesure",
    description:
      "Pour les marques qui ciblent le marché local et l'international avec une architecture FR / EN.",
    recommended: true,
    features: [
      "Direction artistique sur mesure",
      "Structure bilingue FR / EN",
      "Textes et parcours orientés conversion",
      "Optimisation de la vitesse & des images",
      "Transitions CSS fluides et accessibles",
      "Sitemap, Open Graph & visibilité Google",
    ],
  },
  {
    name: "Boutique E-commerce",
    price: "Devis sur mesure",
    description:
      "Pour les marques qui vendent en ligne avec des fiches produits claires et une gestion des commandes simple.",
    features: [
      "Catalogue produits & catégories clair",
      "Panier & paiement mobile faciles d'utilisation",
      "Configuration du paiement & de la livraison",
      "Gestion des commandes & du stock",
      "Bases du SEO e-commerce",
    ],
  },
];

export const pricingPlansByLocale: Record<Locale, PricingPlan[]> = {
  en: pricingPlansEn,
  fr: pricingPlansFr,
};

export const pricingPlans = pricingPlansEn;
