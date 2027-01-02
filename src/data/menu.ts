import type { Locale } from "@/i18n/config";

export type MenuIcon =
  | "monitor" | "shopping" | "rocket" | "refresh" | "smartphone" | "search" | "pin" | "megaphone" | "shield"
  | "health" | "calc" | "scale" | "hammer" | "sofa" | "car" | "compass" | "hotel" | "book" | "help" | "route" | "user" | "globe";
export type MenuLink = { label: string; href: string; icon: MenuIcon };
export type MenuGroup = { title: string; links: MenuLink[] };
export type MenuEntry = {
  key: string;
  label: string;
  /** Plain link when there are no groups; otherwise the "see all" link of the panel. */
  href?: string;
  allLabel?: string;
  groups?: MenuGroup[];
  /** Shows the short WhatsApp help box in the last column. */
  help?: boolean;
};

/** Trade guides and city pages are written in French only, so they show in the French menu only. */
const frenchMenu: MenuEntry[] = [
  {
    key: "services",
    label: "Services",
    href: "/services",
    allLabel: "Voir tous les services",
    help: true,
    groups: [
      {
        title: "Création de sites",
        links: [
          { label: "Site vitrine professionnel", href: "/services/business-website-development", icon: "monitor" },
          { label: "Boutique en ligne", href: "/services/ecommerce", icon: "shopping" },
          { label: "Landing page", href: "/services/landing-page", icon: "rocket" },
          { label: "Refonte de site", href: "/services/website-redesign", icon: "refresh" },
          { label: "Site adapté au mobile", href: "/services/responsive-web-design", icon: "smartphone" },
        ],
      },
      {
        title: "Visibilité sur Google",
        links: [
          { label: "SEO Maroc", href: "/referencement-seo-maroc", icon: "search" },
          { label: "SEO Casablanca", href: "/referencement-seo-casablanca", icon: "pin" },
          { label: "SEO Marrakech", href: "/referencement-seo-marrakech", icon: "pin" },
          { label: "Maintenance et suivi SEO", href: "/services/maintenance-seo", icon: "shield" },
        ],
      },
      {
        title: "Publicité",
        links: [
          { label: "Facebook et Instagram Ads", href: "/services/publicite-facebook-instagram", icon: "megaphone" },
          { label: "Calculer un budget publicitaire", href: "/blog/prix-publicite-facebook-instagram-maroc", icon: "calc" },
        ],
      },
    ],
  },
  {
    key: "trades",
    label: "Métiers",
    groups: [
      {
        title: "Santé et conseil",
        links: [
          { label: "Cabinet dentaire", href: "/blog/creation-site-web-cabinet-dentaire-maroc", icon: "health" },
          { label: "Expert-comptable", href: "/blog/creation-site-web-expert-comptable", icon: "calc" },
          { label: "Avocat", href: "/blog/creation-site-internet-avocat", icon: "scale" },
          { label: "Artisan", href: "/blog/creation-site-internet-artisan", icon: "hammer" },
        ],
      },
      {
        title: "Commerce et tourisme",
        links: [
          { label: "Meubles et décoration", href: "/blog/creation-site-web-magasin-meubles-decoration", icon: "sofa" },
          { label: "Location de voitures", href: "/blog/creation-site-web-location-voiture-maroc", icon: "car" },
          { label: "Agence de voyage et excursions", href: "/blog/creation-site-web-agence-excursions-maroc", icon: "compass" },
          { label: "Hôtel et riad", href: "/blog/creation-site-web-hotel", icon: "hotel" },
        ],
      },
    ],
  },
  {
    key: "cities",
    label: "Villes",
    groups: [
      {
        title: "Au Maroc",
        links: [
          { label: "Casablanca", href: "/creation-site-web-casablanca", icon: "pin" },
          { label: "Rabat", href: "/creation-site-web-rabat", icon: "pin" },
          { label: "Marrakech", href: "/creation-site-web-marrakech", icon: "pin" },
          { label: "Tanger", href: "/creation-site-web-tanger", icon: "pin" },
          { label: "Agadir", href: "/creation-site-web-agadir", icon: "pin" },
          { label: "El Jadida", href: "/creation-site-web-el-jadida", icon: "pin" },
        ],
      },
      {
        title: "Par pays",
        links: [
          { label: "Tout le Maroc", href: "/creation-site-web-maroc", icon: "globe" },
          { label: "France", href: "/creation-site-web-france", icon: "globe" },
        ],
      },
    ],
  },
  { key: "projects", label: "Réalisations", href: "/realisations" },
  { key: "pricing", label: "Tarifs", href: "/tarifs" },
  {
    key: "resources",
    label: "Ressources",
    groups: [
      {
        title: "Pour décider",
        links: [
          { label: "Questions fréquentes", href: "/questions-frequentes", icon: "help" },
          { label: "Blog et guides", href: "/blog", icon: "book" },
          { label: "Ma méthode", href: "/process", icon: "route" },
          { label: "À propos", href: "/a-propos", icon: "user" },
        ],
      },
    ],
  },
  { key: "contact", label: "Contact", href: "/contact" },
];

const englishMenu: MenuEntry[] = [
  {
    key: "services",
    label: "Services",
    href: "/services",
    allLabel: "See all services",
    help: true,
    groups: [
      {
        title: "Websites",
        links: [
          { label: "Business website", href: "/services/business-website-development", icon: "monitor" },
          { label: "Online store", href: "/services/ecommerce", icon: "shopping" },
          { label: "Landing page", href: "/services/landing-page", icon: "rocket" },
        ],
      },
      {
        title: "Improve your site",
        links: [
          { label: "Website redesign", href: "/services/website-redesign", icon: "refresh" },
          { label: "Responsive design", href: "/services/responsive-web-design", icon: "smartphone" },
          { label: "Maintenance and SEO", href: "/services/maintenance-seo", icon: "search" },
        ],
      },
      {
        title: "Advertising",
        links: [
          { label: "Facebook and Instagram Ads", href: "/services/publicite-facebook-instagram", icon: "megaphone" },
        ],
      },
    ],
  },
  { key: "projects", label: "Portfolio", href: "/realisations" },
  { key: "pricing", label: "Pricing", href: "/tarifs" },
  { key: "blog", label: "Blog", href: "/blog" },
  { key: "about", label: "About", href: "/a-propos" },
  { key: "contact", label: "Contact", href: "/contact" },
];

export const menuByLocale: Record<Locale, MenuEntry[]> = { fr: frenchMenu, en: englishMenu };

const within = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

/** Key of the single menu entry to highlight: an exact link first, then a parent section. */
export function activeMenuKey(entries: MenuEntry[], path: string): string | undefined {
  const exact = entries.find(
    (entry) => entry.href === path || entry.groups?.some((group) => group.links.some((link) => link.href === path)),
  );
  return (
    exact ??
    entries.find(
      (entry) =>
        (entry.href && within(path, entry.href)) ||
        entry.groups?.some((group) => group.links.some((link) => within(path, link.href))),
    )
  )?.key;
}
