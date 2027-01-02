import type { Locale } from "@/i18n/config";
import { priceRangeLabel, weeksLabel } from "@/lib/pricing";

type Faq = { question: string; answer: string; link?: { label: string; href: string } };
type ProjectType = Parameters<typeof priceRangeLabel>[0];

const p = (id: ProjectType, lang: Locale) => priceRangeLabel(id, "ma", lang);
const w = (id: ProjectType, lang: Locale) => weeksLabel(id, lang);

/** Short answers shown right under the hero of each service page. */
export const serviceFaqs: Record<string, Record<Locale, Faq[]>> = {
  "business-website-development": {
    fr: [
      { question: "Combien coûte un site vitrine au Maroc ?", answer: `De ${p("vitrine", "fr")} pour 1 à 5 pages, à titre indicatif. Les pages supplémentaires, une deuxième langue ou un blog s'ajoutent à cette base.` },
      { question: "En combien de temps le site est-il en ligne ?", answer: `En général ${w("vitrine", "fr")}, une fois vos textes et photos reçus.` },
      { question: "Pourrai-je modifier le site moi-même ?", answer: "Oui, si nous choisissons WordPress ou une interface d'édition simple. Dites-le dès le départ pour que le site soit construit dans ce sens." },
    ],
    en: [
      { question: "How much does a business website cost in Morocco?", answer: `${p("vitrine", "en")} for 1 to 5 pages, as an indication. Extra pages, a second language, or a blog are added to that base.` },
      { question: "How long until the site is online?", answer: `Usually ${w("vitrine", "en")}, once your text and photos are ready.` },
      { question: "Can I edit the site myself?", answer: "Yes, if we choose WordPress or a simple editing interface. Tell me at the start so the site is built that way." },
    ],
  },
  ecommerce: {
    fr: [
      { question: "Combien coûte une boutique en ligne au Maroc ?", answer: `De ${p("ecommerce", "fr")} pour une boutique de base, à titre indicatif, avec un délai de ${w("ecommerce", "fr")}.` },
      { question: "Quels moyens de paiement peut-on proposer ?", answer: "Le paiement à la livraison et la carte bancaire. Pour la carte, il faut un contrat de paiement en ligne, le plus souvent avec le CMI par l'intermédiaire de votre banque." },
      { question: "WooCommerce ou boutique sur mesure ?", answer: "WooCommerce convient à la plupart des boutiques, car vous gérez vous-même les produits et les commandes. Le sur mesure se justifie pour un parcours d'achat particulier.", link: { label: "Comparer Shopify, WooCommerce et sur mesure", href: "/blog/creer-boutique-en-ligne-maroc-shopify-woocommerce" } },
    ],
    en: [
      { question: "How much does an online store cost in Morocco?", answer: `${p("ecommerce", "en")} for a basic store, as an indication, delivered in ${w("ecommerce", "en")}.` },
      { question: "Which payment methods can I offer?", answer: "Cash on delivery and bank cards. Cards need an online payment contract, most often with CMI through your bank." },
      { question: "WooCommerce or a custom store?", answer: "WooCommerce suits most stores because you manage products and orders yourself. A custom build makes sense when you need an unusual buying flow." },
    ],
  },
  "landing-page": {
    fr: [
      { question: "Quelle différence entre une landing page et un site vitrine ?", answer: "Une landing page présente une seule offre avec un seul bouton d'action. Un site vitrine présente toute l'entreprise sur plusieurs pages." },
      { question: "Quand faut-il une landing page ?", answer: "Quand vous payez de la publicité ou lancez une offre : le visiteur arrive directement sur la réponse à l'annonce, sans chercher dans un menu." },
      { question: "Peut-on mesurer les résultats ?", answer: "Oui. Les envois de formulaire et les clics WhatsApp peuvent être suivis, pour savoir combien de demandes chaque campagne apporte." },
    ],
    en: [
      { question: "What is the difference between a landing page and a website?", answer: "A landing page presents one offer with one action button. A website presents your whole business over several pages." },
      { question: "When do I need a landing page?", answer: "When you pay for ads or launch an offer: visitors land straight on the answer to the ad, without searching a menu." },
      { question: "Can results be measured?", answer: "Yes. Form submissions and WhatsApp clicks can be tracked, so you know how many inquiries each campaign brings." },
    ],
  },
  "website-redesign": {
    fr: [
      { question: "Combien coûte la refonte d'un site web au Maroc ?", answer: `De ${p("redesign", "fr")} pour un site de 1 à 5 pages, à titre indicatif, en ${w("redesign", "fr")}.` },
      { question: "Vais-je perdre ma place sur Google ?", answer: "Le risque se réduit fortement si les pages utiles sont gardées et si chaque ancienne adresse redirige vers la nouvelle. Ce travail est fait avant la mise en ligne." },
      { question: "Comment savoir si mon site a besoin d'une refonte ?", answer: "Trois signes : il est lent ou illisible sur téléphone, vous ne pouvez plus le modifier, ou il ne vous apporte aucune demande." },
    ],
    en: [
      { question: "How much does a website redesign cost in Morocco?", answer: `${p("redesign", "en")} for a 1 to 5 page site, as an indication, in ${w("redesign", "en")}.` },
      { question: "Will I lose my Google rankings?", answer: "The risk drops sharply when useful pages are kept and every old address redirects to the new one. That work is done before launch." },
      { question: "How do I know my site needs a redesign?", answer: "Three signs: it is slow or hard to read on a phone, you can no longer edit it, or it brings you no inquiries." },
    ],
  },
  "responsive-web-design": {
    fr: [
      { question: "C'est quoi un site responsive ?", answer: "Un site qui s'adapte tout seul à l'écran : texte lisible, boutons faciles à toucher et images à la bonne taille sur téléphone, tablette et ordinateur." },
      { question: "Le responsive est-il compris dans le prix ?", answer: "Oui. Tous les sites que je réalise sont conçus pour le mobile et l'ordinateur, sans supplément." },
      { question: "Le mobile compte-t-il pour Google ?", answer: "Oui. Google se base sur la version mobile de vos pages pour les indexer et les classer." },
    ],
    en: [
      { question: "What is a responsive website?", answer: "A site that adapts to the screen by itself: readable text, easy-to-tap buttons, and correctly sized images on phone, tablet, and computer." },
      { question: "Is responsive design included in the price?", answer: "Yes. Every site I build is designed for mobile and desktop at no extra cost." },
      { question: "Does mobile matter for Google?", answer: "Yes. Google uses the mobile version of your pages to index and rank them." },
    ],
  },
  "maintenance-seo": {
    fr: [
      { question: "Que comprend la maintenance d'un site web ?", answer: "Les mises à jour de sécurité, l'ajout de contenus et de pages, l'optimisation de la vitesse et le suivi technique. Le contenu exact est fixé dans le devis." },
      { question: "Combien de temps pour voir l'effet du SEO ?", answer: "Pour le nom de votre entreprise, cela peut aller vite. Pour une recherche disputée, comptez en général plusieurs mois.", link: { label: "Voir les prix et les délais du SEO au Maroc", href: "/referencement-seo-maroc" } },
      { question: "Pouvez-vous garantir la première place sur Google ?", answer: "Non, et personne ne le peut. Je peux garantir un site propre techniquement et des pages qui répondent aux recherches de vos clients." },
    ],
    en: [
      { question: "What does website maintenance include?", answer: "Security updates, new content and pages, speed tuning, and technical monitoring. The exact scope is set in the quote." },
      { question: "How long does SEO take to show results?", answer: "For your own business name it can be quick. For a competitive search, expect several months in general." },
      { question: "Can you guarantee first place on Google?", answer: "No, and nobody can. I can guarantee a technically clean site and pages that answer what your customers search for." },
    ],
  },
  "publicite-facebook-instagram": {
    fr: [
      { question: "Combien coûte une publicité Facebook ou Instagram ?", answer: "Il y a deux budgets. Le budget publicitaire va à Meta, et c'est vous qui le fixez. La création et le suivi des campagnes sont indiqués à part dans le devis, selon le nombre d'annonces et de visuels. Depuis octobre 2026, Meta ajoute aussi 20 % de TVA aux comptes marocains sans identifiant fiscal.", link: { label: "Calculer votre budget publicitaire", href: "/blog/prix-publicite-facebook-instagram-maroc" } },
      { question: "Faut-il un site web pour faire de la publicité ?", answer: "Non. Une annonce peut ouvrir une conversation WhatsApp ou un formulaire. Une page dédiée aide quand le client a besoin de voir les prix, les photos ou les conditions avant d'écrire.", link: { label: "Voir le service landing page", href: "/services/landing-page" } },
      { question: "Publicité Meta ou SEO : par quoi commencer ?", answer: "La publicité apporte des visites tout de suite et s'arrête avec le budget. Le SEO est plus lent, mais les pages restent. Aucune des deux ne garantit un nombre de ventes.", link: { label: "Comprendre le SEO au Maroc", href: "/referencement-seo-maroc" } },
    ],
    en: [
      { question: "How much do Facebook or Instagram ads cost?", answer: "There are two budgets. The ad budget goes to Meta, and you set it. Creating and following the campaigns is quoted separately, based on the number of ads and visuals. Since October 2026, Meta also adds 20% VAT to Moroccan ad accounts without a tax ID." },
      { question: "Do I need a website to run ads?", answer: "No. An ad can open a WhatsApp chat or a form. A dedicated page helps when people need to see prices, photos, or conditions before writing to you.", link: { label: "See the landing page service", href: "/services/landing-page" } },
      { question: "Meta Ads or SEO: where should I start?", answer: "Ads bring visits right away and stop with the budget. SEO is slower, but the pages stay. Neither can guarantee a number of sales." },
    ],
  },
};
