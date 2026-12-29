import type { Locale } from "@/i18n/config";

/** Worries clients have before signing, answered on /tarifs. Payment terms confirmed by Yassine (December 2026). */
export const reassuranceItems: Record<Locale, { question: string; answer: string }[]> = {
  fr: [
    {
      question: "Comment se passe le paiement ?",
      answer: "En deux fois : 50 % pour démarrer le projet, puis 50 % à la livraison du site.",
    },
    {
      question: "Et si le design ne me plaît pas ?",
      answer:
        "Vous validez le design avant le développement. Le nombre de modifications comprises est écrit dans le contrat, donc vous le connaissez avant de signer.",
    },
    {
      question: "Le prix peut-il augmenter en cours de route ?",
      answer:
        "Le devis ferme fixe le prix des pages et des fonctions prévues. Si vous voulez ajouter quelque chose, vous recevez d'abord un prix, et c'est vous qui décidez.",
    },
    {
      question: "À qui appartient le site ?",
      answer: "À vous. Le nom de domaine, l'hébergement et les accès sont au nom de votre entreprise.",
    },
    {
      question: "Que se passe-t-il si vous n'êtes plus disponible ?",
      answer:
        "Vous gardez tous les accès et le site est fait avec des outils connus, WordPress ou Next.js. Un autre développeur peut donc prendre la suite.",
    },
    {
      question: "Quand vaut-il mieux choisir quelqu'un d'autre ?",
      answer:
        "Si vous avez besoin en même temps de vidéo, d'une identité de marque complète et de grandes campagnes publicitaires, une agence sera plus adaptée. Je vous le dirai dès le premier appel.",
    },
  ],
  en: [
    {
      question: "How does payment work?",
      answer: "In two parts: 50% to start the project, then 50% when the site is delivered.",
    },
    {
      question: "What if I don't like the design?",
      answer:
        "You approve the design before development starts. The number of changes included is written in the contract, so you know it before you sign.",
    },
    {
      question: "Can the price go up along the way?",
      answer:
        "The fixed quote sets the price of the planned pages and features. If you want to add something, you get a price first, and the decision is yours.",
    },
    {
      question: "Who owns the site?",
      answer: "You do. The domain name, hosting, and logins are in your company's name.",
    },
    {
      question: "What happens if you are no longer available?",
      answer:
        "You keep every login, and the site is built with well-known tools, WordPress or Next.js. Another developer can take over.",
    },
    {
      question: "When should I choose someone else?",
      answer:
        "If you need video, a full brand identity, and large ad campaigns at the same time, an agency is a better fit. I will tell you so on the first call.",
    },
  ],
};
