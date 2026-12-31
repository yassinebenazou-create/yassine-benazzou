import type { BlogArticle } from "@/data/articles";
import { accountantPrices } from "@/data/article-expert-comptable";
import { fillPriceTokens } from "@/lib/pricing";

const { smallFr, mediumFr } = accountantPrices;

const common = {
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  sections: [],
  relatedServiceSlug: "business-website-development",
  relatedServiceLabel: "Voir la création de site professionnel",
  relatedLandingHref: "/creation-site-web-france",
  relatedLandingLabel: "Développeur web freelance France",
  secondaryLandingHref: "/devis",
  secondaryLandingLabel: "Estimer votre budget",
};

/** Guides for clients in France: prices, lawyers, tradespeople. */
export const franceGuides: BlogArticle[] = [
  {
    ...common,
    slug: "prix-site-internet-france",
    coverImage: "/blog/prix-site-internet-france.webp",
    coverAlt: "Illustration : trois maquettes de site internet, de la plus simple à la plus complète.",
    title: "Prix d’un site internet en France : combien prévoir en 2027 ?",
    metaTitle: "Prix d’un site internet en 2027 : vitrine et boutique",
    seoDescription:
      "Prix d’un site internet en France : vitrine, boutique et refonte, frais annuels, écart entre freelance et agence, et points à vérifier dans un devis.",
    category: "Budget · France",
    readingTime: "5 min",
    intro:
      "Deux devis pour le même site peuvent aller du simple au triple. Voici les repères du marché, mes prix, et ce qu’il faut vérifier avant de signer.",
    bodyMarkdown: fillPriceTokens(`## Combien coûte un site internet en France ?

| Type de site | Prix médian en agence | La moitié des projets | Mon prix indicatif |
| --- | --- | --- | --- |
| Site vitrine | 3 500 € | 2 000 à 8 000 € | {{vitrine.fr}} |
| Boutique en ligne | 10 000 € | 3 000 à 40 000 € | {{ecommerce.fr}} |
| Refonte | 7 000 € | Non publié | {{redesign.fr}} |

Les prix du marché viennent du baromètre de La Fabrique du Net, consulté en décembre 2026. Il s’appuie sur les budgets de projets passés par sa plateforme. Mes prix concernent un site de 1 à 5 pages, sans option.

## Pourquoi mes prix sont-ils plus bas ?

Je suis développeur freelance au Maroc. Je n’ai ni équipe commerciale ni bureaux en France, et vous échangez directement avec moi. Le travail se fait à distance, en français et sur des horaires proches des vôtres.

Une agence reste un meilleur choix si vous avez besoin en même temps d’une stratégie de marque, d’une vidéo et d’une équipe disponible tous les jours. [Voir comment je travaille avec la France](/creation-site-web-france).

## Qu’est-ce qui fait monter le prix ?

- Le nombre de pages différentes à dessiner.
- La rédaction des textes et la recherche de photos.
- Une deuxième langue.
- La prise de rendez-vous, le paiement ou l’espace client.
- La reprise d’un ancien site avec beaucoup de contenus.
- Un délai court.

## Quels frais prévoir chaque année ?

| Frais | Ordre de grandeur |
| --- | --- |
| Nom de domaine en .fr | Environ 8 € HT par an chez un grand hébergeur |
| Hébergement mutualisé | Environ 3 à 10 € HT par mois |
| Maintenance | Selon le devis et le nombre de modifications |

Ces tarifs d’hébergement ont été relevés en octobre 2026 par La Fabrique du Net. Vérifiez le prix de renouvellement, car la première année est souvent en promotion.

## Un site gratuit suffit-il ?

Un outil gratuit peut suffire pour tester une idée. Vérifiez trois points : l’adresse du site contient-elle le nom de l’outil, y a-t-il de la publicité, et pouvez-vous récupérer vos textes si vous partez ? Pour une entreprise qui veut des clients, prévoyez au moins votre propre nom de domaine.

## Que vérifier dans un devis ?

- Le nombre de pages et qui écrit les textes.
- Le nombre de corrections comprises.
- Le nom de domaine, qui doit être à votre nom.
- Les accès que vous recevez à la fin.
- Les frais après la mise en ligne.
- Le prix affiché, hors taxes ou taxes comprises.

[Estimez votre projet en deux minutes](/devis). Vous voyez une fourchette avant de laisser vos coordonnées.`),
    faqs: [
      {
        question: "Quel est le prix d’un site vitrine en France ?",
        answer: fillPriceTokens(
          "Le prix médian est de 3 500 € selon le baromètre 2026 de La Fabrique du Net. Chez moi, un site de 1 à 5 pages coûte de {{vitrine.fr}}, à titre indicatif.",
        ),
      },
      {
        question: "Combien coûte une boutique en ligne ?",
        answer: fillPriceTokens(
          "Le prix médian relevé en agence est de 10 000 €, avec de grands écarts. Chez moi, une boutique de base coûte de {{ecommerce.fr}}, à titre indicatif.",
        ),
      },
      {
        question: "Combien coûte un site internet par mois ?",
        answer:
          "Hors maintenance, le domaine et un hébergement mutualisé représentent souvent quelques euros par mois. La maintenance s’ajoute selon le devis.",
      },
      {
        question: "Combien de temps faut-il pour créer un site ?",
        answer: fillPriceTokens(
          "Comptez {{vitrine.weeks}} pour un site vitrine de 1 à 5 pages, une fois les textes et les photos prêts.",
        ),
      },
    ],
    relatedSlugs: ["creation-site-internet-artisan", "creation-site-internet-avocat"],
  },
  {
    ...common,
    slug: "creation-site-internet-avocat",
    coverImage: "/blog/creation-site-internet-avocat.webp",
    coverAlt: "Illustration : maquette sobre d’un site de cabinet d’avocat avec domaines d’intervention et rendez-vous.",
    title: "Création de site internet pour avocat : pages, prix et règles à respecter",
    metaTitle: "Création site internet avocat : prix, pages et règles",
    seoDescription:
      "Créer un site internet d’avocat : nom de domaine, règles de l’article 10 du RIN, pages à prévoir, prix indicatifs et points à valider avec l’Ordre.",
    category: "Avocats · France",
    readingTime: "5 min",
    intro:
      "Un futur client veut savoir si vous traitez son problème, où se trouve le cabinet et comment vous joindre. Le site doit répondre, tout en respectant la déontologie.",
    bodyMarkdown: `## Quelles règles pour le site d’un avocat ?

L’article 10 du règlement intérieur national (RIN) encadre la communication des avocats. Voici les points qui touchent directement le site.

| Sujet | Ce qu’il faut prévoir |
| --- | --- |
| Nom de domaine | Il contient votre nom ou celui du cabinet, avec le mot « avocat » si vous le souhaitez |
| Domaine interdit | Un nom générique, comme une matière du droit sans votre nom |
| Information de l’Ordre | Vous informez le conseil de l’Ordre sans délai à l’ouverture ou après une modification importante |
| Publicité | Aucune bannière pour un produit ou un service extérieur à la profession |
| Spécialiste | Le mot est réservé aux titulaires d’un certificat de spécialisation |
| Activités dominantes | Trois au maximum, avec une pratique réelle et habituelle |
| Comparaison | Pas de publicité trompeuse, comparative ou dénigrante |

Ce résumé s’appuie sur le texte publié par le Conseil national des barreaux en avril 2020. Il ne remplace pas un avis de votre Ordre : vérifiez la version en vigueur et les usages de votre barreau.

## Quelles pages prévoir ?

- Une page d’accueil qui dit ce que vous faites, pour qui et dans quelle ville.
- Une page par domaine d’intervention, écrite avec des mots simples.
- Une page sur l’avocat ou l’équipe : barreau, parcours, langues parlées.
- Une page sur les honoraires : comment ils sont fixés et ce que comprend le premier rendez-vous.
- Une page contact avec l’adresse, le plan, le téléphone et les horaires.
- Les mentions légales et la politique de confidentialité.

## Comment écrire une page qui aide le client ?

Partez de sa question, pas du nom de la matière. « Je viens d’être licencié, que faire ? » est plus clair que « Contentieux prud’homal ». Expliquez les étapes, les documents à préparer et les délais à faire vérifier rapidement.

Relisez chaque texte avant publication. Je prépare la structure, vous gardez la responsabilité du contenu juridique.

## Quel formulaire de contact ?

Demandez peu : nom, téléphone, sujet général et disponibilité. Évitez de recevoir les détails d’un dossier par un simple formulaire. Indiquez que l’envoi d’un message ne crée pas encore de relation avec le cabinet.

## Combien coûte un site d’avocat ?

| Site du cabinet | Mon prix indicatif | Délai indicatif |
| --- | --- | --- |
| Essentiel, 1 à 5 pages | ${smallFr} | 2 à 3 semaines |
| Complet, 6 à 12 pages | ${mediumFr} | 3 à 5 semaines |

La prise de rendez-vous en ligne et une deuxième langue sont en option. [Estimez votre budget](/devis) ou lisez le [guide des prix en France](/blog/prix-site-internet-france).

## Comment être trouvé dans votre ville ?

Complétez votre fiche Google avec la même adresse que sur le site. Créez une page utile pour chaque domaine que vous pratiquez vraiment. Une page complète sur une situation fréquente vaut mieux que dix pages presque identiques avec des noms de villes.

Je suis développeur web freelance et je travaille à distance avec la France. Je n’ai pas encore de cabinet d’avocat parmi mes projets publiés : [regardez mes autres réalisations](/realisations) pour juger la qualité.`,
    faqs: [
      {
        question: "Un avocat peut-il avoir un site internet ?",
        answer:
          "Oui. Il doit informer le conseil de l’Ordre sans délai à l’ouverture du site et lui communiquer les noms de domaine utilisés, selon l’article 10.5 du RIN.",
      },
      {
        question: "Quel nom de domaine choisir pour un cabinet d’avocat ?",
        answer:
          "Choisissez votre nom ou celui du cabinet, en entier ou abrégé, avec le mot « avocat » si vous le souhaitez. Un nom générique comme une matière du droit seule est interdit.",
      },
      {
        question: "Combien coûte un site internet d’avocat ?",
        answer: `À titre indicatif, de ${smallFr} pour 1 à 5 pages et de ${mediumFr} pour 6 à 12 pages, hors options.`,
      },
      {
        question: "Peut-on écrire « spécialiste » sur le site ?",
        answer:
          "Seulement si vous avez le certificat de spécialisation. Sinon, parlez de domaines d’intervention ou d’activités dominantes, dans la limite prévue par le RIN.",
      },
    ],
    relatedSlugs: ["prix-site-internet-france", "creation-site-web-expert-comptable"],
  },
  {
    ...common,
    slug: "creation-site-internet-artisan",
    coverImage: "/blog/creation-site-internet-artisan.webp",
    coverAlt: "Illustration : maquette d’un site d’artisan avec photos de chantiers et bouton d’appel.",
    title: "Création de site internet pour artisan : recevoir des demandes de devis",
    metaTitle: "Création site internet artisan : prix et pages utiles",
    seoDescription:
      "Créer un site internet d’artisan : pages utiles, photos de chantiers, demandes de devis, mentions obligatoires et prix pour plombier, maçon ou électricien.",
    category: "Artisans · France",
    readingTime: "5 min",
    intro:
      "Un client compare deux ou trois artisans avant d’appeler. Il veut voir vos chantiers, votre zone et un numéro facile à trouver.",
    bodyMarkdown: `## De quoi un artisan a-t-il besoin sur son site ?

| Page | Ce qu’elle doit montrer |
| --- | --- |
| Accueil | Votre métier, votre ville et le téléphone, visibles sans défiler |
| Services | Une page par travail important : salle de bain, toiture, tableau électrique |
| Chantiers | Photos avant et après, lieu et durée |
| Zone d’intervention | Les communes où vous vous déplacez vraiment |
| Devis | Un formulaire court, avec la possibilité d’envoyer des photos |

Cinq pages suffisent souvent pour commencer.

## Comment recevoir de meilleures demandes ?

- Mettez le bouton d’appel en haut de chaque page sur téléphone.
- Demandez la commune, le type de travaux et la date souhaitée.
- Dites ce que vous ne faites pas. Vous perdrez moins de temps en visites inutiles.
- Donnez un exemple de prix ou un prix de départ quand c’est possible.
- Indiquez sous combien de temps vous répondez, seulement si vous pouvez le tenir.

## Site internet ou plateformes de devis ?

Les plateformes apportent des contacts, mais le même client est souvent proposé à plusieurs artisans. Votre site présente seulement votre travail, et les clients qui vous sont recommandés peuvent y vérifier vos chantiers. Beaucoup d’artisans peuvent garder les deux au début, puis comparer.

## Quelles mentions afficher ?

Un site professionnel en France doit identifier l’entreprise. Pour un entrepreneur individuel, le site du Service Public demande notamment :

- vos nom et prénom avec la mention « EI » ou « entrepreneur individuel » ;
- l’adresse, l’e-mail et le téléphone ;
- le numéro d’immatriculation au registre national des entreprises ;
- le numéro de TVA si vous en avez un ;
- le nom et les coordonnées de l’hébergeur.

Un formulaire oblige aussi à informer sur l’usage des données personnelles. La liste complète est sur la page « Mentions obligatoires sur le site internet d’une entreprise » d’Entreprendre Service Public. Si une assurance décennale couvre vos travaux, montrez-la aussi : c’est une information que les clients recherchent.

## Combien coûte un site internet d’artisan ?

| Site | Mon prix indicatif | Délai indicatif |
| --- | --- | --- |
| Essentiel, 1 à 5 pages | ${smallFr} | 2 à 3 semaines |
| Complet, 6 à 12 pages | ${mediumFr} | 3 à 5 semaines |

Ajoutez chaque année le nom de domaine et l’hébergement. [Estimez votre budget](/devis) ou lisez le [guide des prix en France](/blog/prix-site-internet-france).

## Comment être trouvé dans votre commune ?

- Créez et complétez votre fiche Google, avec des photos de vrais chantiers.
- Demandez un avis à la fin de chaque chantier.
- Écrivez une page par travail, avec les questions de vos clients.
- Citez les communes où vous avez déjà travaillé, avec un exemple.

Vous n’avez pas besoin d’écrire beaucoup. Envoyez-moi vos photos et les réponses que vous donnez déjà au téléphone. Je travaille à distance, en français : [voir ma méthode pour la France](/creation-site-web-france) et [mes réalisations](/realisations).`,
    faqs: [
      {
        question: "Combien coûte un site internet pour un artisan ?",
        answer: `À titre indicatif, de ${smallFr} pour 1 à 5 pages et de ${mediumFr} pour 6 à 12 pages, hors options.`,
      },
      {
        question: "Un artisan a-t-il besoin d’un site s’il a une fiche Google ?",
        answer:
          "La fiche Google est la première chose à faire. Le site ajoute les détails : vos chantiers, une page par travail et un formulaire de devis.",
      },
      {
        question: "Quelles photos faut-il préparer ?",
        answer:
          "Dix à vingt photos de vrais chantiers suffisent pour commencer. Prenez le même angle avant et après, en pleine lumière, avec l’accord du client.",
      },
      {
        question: "Qui met le site à jour ?",
        answer:
          "Vous pouvez ajouter vos chantiers vous-même avec une interface simple, ou me confier les ajouts avec la maintenance.",
      },
    ],
    relatedSlugs: ["prix-site-internet-france", "comment-choisir-developpeur-web-freelance"],
  },
];
