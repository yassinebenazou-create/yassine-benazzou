import type { BlogArticle } from "@/data/articles";
import { fillPriceTokens } from "@/lib/pricing";

const common = {
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  sections: [],
  secondaryLandingHref: "/devis",
  secondaryLandingLabel: "Estimer votre budget",
};

/** Guides written from sites already online (Temghid, Lux Time Cars, AtlasQuad). */
export const businessGuides: BlogArticle[] = [
  {
    ...common,
    slug: "creer-boutique-en-ligne-maroc-shopify-woocommerce",
    coverImage: "/projects/gostostore.webp",
    coverAlt: "Page d’accueil de la boutique en ligne Gosto Store.",
    title: "Créer une boutique en ligne au Maroc : Shopify, WooCommerce ou sur mesure ?",
    metaTitle: "Boutique en ligne Maroc : Shopify ou WooCommerce ?",
    seoDescription:
      "Créer une boutique en ligne au Maroc : comparatif Shopify, WooCommerce et sur mesure, prix, paiement par carte, paiement à la livraison et étapes.",
    category: "E-commerce · Maroc",
    readingTime: "6 min",
    intro:
      "Le bon choix dépend surtout de trois choses : la façon dont vos clients paient, le nombre de produits et qui va gérer la boutique au quotidien.",
    bodyMarkdown: fillPriceTokens(`## Shopify, WooCommerce ou sur mesure : le comparatif

| Critère | Shopify | WooCommerce | Sur mesure |
| --- | --- | --- | --- |
| Pour qui | Vous voulez lancer vite et tout gérer dans un seul outil | Vous voulez garder la main sur votre site et vos frais | Vous avez un parcours d’achat particulier |
| Coût fixe | Abonnement mensuel en devises | Hébergement et nom de domaine | Hébergement et nom de domaine |
| Commission de la plateforme | Oui, sur les paiements par carte via un service externe | Non | Non |
| Paiement à la livraison | Oui | Oui | Oui |
| Mises à jour | Faites par Shopify | À prévoir chaque mois | À prévoir selon le site |

## Shopify fonctionne-t-il au Maroc ?

Oui, vous pouvez ouvrir une boutique Shopify et vendre au Maroc avec le paiement à la livraison. La limite concerne la carte bancaire : Shopify Payments, le paiement intégré de Shopify, n’est pas proposé au Maroc. La liste officielle des pays, consultée fin décembre 2026, ne mentionne pas le Maroc.

Vous devez donc passer par un prestataire de paiement externe compatible. Shopify ajoute alors ses propres frais sur chaque paiement par carte : 2 % avec le forfait Basic, selon les comparatifs publiés fin 2026. Vérifiez les tarifs à jour sur le site de Shopify avant de vous abonner.

## Quand choisir WooCommerce ?

WooCommerce s’ajoute à un site WordPress. Il n’y a pas d’abonnement à la plateforme et vous gérez vous-même les produits, les prix et les commandes. C’est un bon choix si votre budget mensuel doit rester bas et si vous voulez aussi publier des pages et des articles.

En échange, il faut faire les mises à jour, les sauvegardes et surveiller la sécurité. Vous pouvez les faire vous-même ou les confier à un [service de maintenance](/services/maintenance-seo).

## Quand faire une boutique sur mesure ?

Le sur mesure se justifie quand un outil standard vous bloque : produits à configurer, prix qui changent selon les dimensions, commande qui passe par WhatsApp, ou besoin d’un site très rapide. Il coûte plus cher au départ, mais vous ne payez pas de commission à une plateforme.

## Combien coûte une boutique en ligne au Maroc ?

Chez moi, une boutique e-commerce coûte de {{ecommerce.ma}}, avec un délai de {{ecommerce.weeks}}, à titre indicatif. Le prix dépend du nombre de produits, des moyens de paiement et des langues.

Ajoutez chaque année le nom de domaine, l’hébergement et la maintenance. Comptez aussi les frais de votre prestataire de paiement. [Estimez votre projet en deux minutes](/devis).

## Comment accepter les paiements ?

- Paiement à la livraison : le plus simple pour commencer. Appelez ou écrivez au client avant l’envoi pour limiter les refus.
- Carte bancaire : il faut un contrat de paiement en ligne, le plus souvent avec le CMI par l’intermédiaire de votre banque. Préparez vos documents d’entreprise, vos conditions de vente et votre politique de retour.
- Virement ou commande par WhatsApp : utile pour les produits chers ou sur mesure.

## Les étapes pour lancer votre boutique

- Choisissez 10 à 30 produits pour démarrer, pas tout le catalogue.
- Prenez de vraies photos, avec les dimensions et le délai de livraison.
- Fixez les frais de livraison par ville.
- Écrivez les conditions de vente et de retour.
- Testez une commande complète sur votre téléphone.
- Ouvrez la boutique, puis ajoutez les autres produits.

J’ai réalisé plusieurs boutiques au Maroc, dont [Temghid](/realisations/temghid) pour le mobilier et [Gosto Store](/realisations/gostostore). Vous pouvez les ouvrir et tester le parcours d’achat.`),
    faqs: [
      {
        question: "Shopify Payments est-il disponible au Maroc ?",
        answer:
          "Non. Le Maroc ne figure pas dans la liste officielle des pays de Shopify Payments, consultée fin décembre 2026. Il faut un prestataire de paiement externe pour la carte bancaire.",
      },
      {
        question: "Quelle est la solution la moins chère pour vendre en ligne au Maroc ?",
        answer:
          "WooCommerce évite l’abonnement mensuel à une plateforme : vous payez surtout la création, l’hébergement et la maintenance. Le paiement à la livraison permet de commencer sans contrat de paiement par carte.",
      },
      {
        question: "Peut-on vendre en ligne sans carte bancaire au Maroc ?",
        answer:
          "Oui. Beaucoup de boutiques commencent avec le paiement à la livraison, puis ajoutent la carte bancaire quand les commandes deviennent régulières.",
      },
      {
        question: "Combien de temps faut-il pour créer une boutique en ligne ?",
        answer: fillPriceTokens(
          "Comptez {{ecommerce.weeks}} pour une boutique de base, une fois les photos, les prix et les textes prêts.",
        ),
      },
    ],
    relatedServiceSlug: "ecommerce",
    relatedServiceLabel: "Voir le service e-commerce",
    relatedLandingHref: "/creation-site-web-maroc",
    relatedLandingLabel: "Création site web Maroc",
    relatedSlugs: ["creation-site-web-magasin-meubles-decoration", "combien-coute-creation-site-web-maroc"],
  },
  {
    ...common,
    slug: "creation-site-web-magasin-meubles-decoration",
    coverImage: "/projects/temghid-homepage.webp",
    coverAlt: "Page d’accueil de la boutique de mobilier Temghid.",
    title: "Création de site web pour magasin de meubles et décoration au Maroc",
    metaTitle: "Site web magasin de meubles et décoration Maroc",
    seoDescription:
      "Site web pour magasin de meubles, salon marocain ou décoration au Maroc : catalogue, bouton WhatsApp, prix et exemple d’une boutique en ligne réelle.",
    category: "Meubles & Décoration · Maroc",
    readingTime: "5 min",
    intro:
      "Vos photos Instagram plaisent, mais le client doit encore demander le prix, les dimensions et la livraison. Un site répond à sa place.",
    bodyMarkdown: fillPriceTokens(`## Instagram suffit-il pour vendre des meubles ?

Instagram montre bien vos modèles à ceux qui vous suivent déjà. Un client qui tape « salon marocain Rabat » ou « table en noyer Casablanca » dans Google cherche autre chose : des modèles classés, une idée du prix et un magasin où aller.

Gardez Instagram pour attirer, et utilisez le site pour répondre et recevoir les demandes.

## Quelles pages prévoir ?

| Page | Ce que le client y trouve |
| --- | --- |
| Collections | Salons, chambres, tables, rideaux ou luminaires, bien séparés |
| Fiche produit | Photos, dimensions, matière, couleurs, prix ou « prix sur demande » |
| Sur mesure | Comment commander, quelles mesures envoyer, quel délai prévoir |
| Livraison | Les villes livrées, le montage et les frais |
| Showroom | Adresse, plan, horaires et téléphone |

## Vendre en ligne ou recevoir des demandes ?

- Prix fixes et produits en stock : une boutique avec panier et paiement à la livraison.
- Fabrication sur mesure : un catalogue avec un bouton WhatsApp sur chaque modèle. Le message contient déjà le nom du meuble.
- Les deux : la décoration en vente directe, les salons sur demande.

## L’exemple de Temghid

[Temghid](/realisations/temghid) est une boutique de mobilier et de décoration que j’ai réalisée. Elle présente des sélections, les offres du mois et les meilleures ventes, puis explique la commande et la livraison partout au Maroc. Vous pouvez la visiter sur temghid.ma.

Pour un studio qui vend un service plutôt que des produits, regardez [Eleva Design](/realisations/eleva-design), une vitrine d’architecture intérieure à Casablanca avec galerie de projets et demande de devis.

## Combien coûte un site pour un magasin de meubles ?

| Type de site | Prix indicatif | Délai indicatif |
| --- | --- | --- |
| Catalogue simple avec WhatsApp, 1 à 5 pages | {{vitrine.ma}} | {{vitrine.weeks}} |
| Boutique en ligne avec commande | {{ecommerce.ma}} | {{ecommerce.weeks}} |

Le nombre de produits à ajouter et la qualité des photos font la plus grande différence. [Estimez votre budget](/devis).

## Comment être trouvé sur Google dans votre ville ?

- Complétez votre fiche Google avec des photos récentes et les bons horaires.
- Créez une page par type de produit : salons, rideaux, tables, lits.
- Écrivez le nom de la ville et du quartier de votre showroom.
- Demandez un avis à chaque client livré.
- Nommez vos photos avec des mots simples, par exemple « table à manger en noyer ».`),
    faqs: [
      {
        question: "Combien coûte un site web pour un magasin de meubles au Maroc ?",
        answer: fillPriceTokens(
          "À titre indicatif, de {{vitrine.ma}} pour un catalogue simple avec WhatsApp, et de {{ecommerce.ma}} pour une boutique avec commande en ligne.",
        ),
      },
      {
        question: "Faut-il afficher les prix des meubles sur le site ?",
        answer:
          "Oui si vos prix sont fixes, car le client gagne du temps. Pour le sur mesure, indiquez un prix de départ ou un exemple, puis un bouton pour demander un prix exact.",
      },
      {
        question: "Peut-on utiliser les photos d’Instagram ?",
        answer:
          "Oui, si elles sont à vous. Envoyez les fichiers d’origine plutôt que des captures d’écran, pour garder une bonne qualité.",
      },
      {
        question: "Qui ajoute les nouveaux modèles après la mise en ligne ?",
        answer:
          "Vous pouvez le faire vous-même avec une interface simple comme WooCommerce, ou me confier les ajouts avec la maintenance.",
      },
    ],
    relatedServiceSlug: "ecommerce",
    relatedServiceLabel: "Voir le service e-commerce",
    relatedLandingHref: "/creation-site-web-casablanca",
    relatedLandingLabel: "Création site web Casablanca",
    relatedSlugs: ["creer-boutique-en-ligne-maroc-shopify-woocommerce", "combien-coute-creation-site-web-maroc"],
  },
  {
    ...common,
    slug: "creation-site-web-location-voiture-maroc",
    coverImage: "/projects/luxtime-cars-homepage.webp",
    coverAlt: "Page d’accueil du site de location de voitures Lux Time Cars.",
    title: "Création de site web pour agence de location de voitures au Maroc",
    metaTitle: "Site web location de voiture Maroc : prix et pages",
    seoDescription:
      "Créer un site web de location de voiture au Maroc : flotte, réservation, livraison à l’aéroport, prix indicatifs et exemple d’un site à Casablanca.",
    category: "Location de voitures · Maroc",
    readingTime: "5 min",
    intro:
      "Un client qui arrive à l’aéroport compare trois agences sur son téléphone. Il choisit souvent celle qui répond le plus vite à ses questions.",
    bodyMarkdown: fillPriceTokens(`## Ce que le client veut savoir avant de réserver

- Quelle voiture, et à quel prix par jour.
- Où la récupérer : agence, hôtel ou aéroport.
- Le montant de la caution et les documents demandés.
- Ce que l’assurance couvre.
- Comment joindre l’agence si le vol est en retard.

Si ces réponses sont visibles en quelques secondes, le client vous écrit. Sinon, il passe à l’agence suivante.

## Quelles pages prévoir ?

| Page | Son rôle |
| --- | --- |
| Flotte | Une fiche par voiture : photos, places, boîte, prix de départ |
| Réservation | Dates, lieu de prise en charge, téléphone |
| Villes et aéroports | Une page par lieu où vous livrez vraiment |
| Conditions | Âge, permis, caution, assurance, carburant |
| Contact | Téléphone et WhatsApp toujours visibles |

Prévoyez au moins le français et l’anglais, car une partie de vos clients réserve depuis l’étranger.

## Réservation en ligne ou demande par WhatsApp ?

- Demande par WhatsApp ou formulaire : simple et moins cher. Vous confirmez la disponibilité vous-même.
- Réservation avec calendrier : utile si vous avez beaucoup de voitures et une personne qui met les disponibilités à jour.

Commencez par la demande simple. Ajoutez le calendrier quand le nombre de demandes le justifie.

## L’exemple de Lux Time Cars

[Lux Time Cars](/realisations/lux-time-cars) est un site de location que j’ai réalisé pour une agence de Casablanca. Il présente la flotte, les services et les options de livraison dans plusieurs villes du Maroc, avec un accès rapide à la réservation et au téléphone, en français et en anglais.

## Combien coûte un site de location de voitures ?

| Type de site | Prix indicatif | Délai indicatif |
| --- | --- | --- |
| Vitrine avec flotte et WhatsApp, 1 à 5 pages | {{vitrine.ma}} | {{vitrine.weeks}} |
| Site avec réservation et gestion sur mesure | {{webapp.ma}} | {{webapp.weeks}} |

La deuxième langue et les pages supplémentaires s’ajoutent à ces fourchettes. [Estimez votre budget](/devis).

## Comment être trouvé sur Google ?

Les grandes plateformes occupent les recherches générales. Visez plutôt des recherches précises : « location voiture aéroport Casablanca », « location 7 places Marrakech » ou « location longue durée Agadir ». Créez une page utile pour chaque lieu où vous livrez vraiment, et demandez un avis Google à chaque retour de voiture.`),
    faqs: [
      {
        question: "Combien coûte un site web de location de voitures au Maroc ?",
        answer: fillPriceTokens(
          "À titre indicatif, de {{vitrine.ma}} pour une vitrine avec la flotte et WhatsApp. Un système de réservation sur mesure coûte de {{webapp.ma}}.",
        ),
      },
      {
        question: "Faut-il afficher les prix par jour ?",
        answer:
          "Oui, au moins un prix de départ par voiture. Précisez ce qui change le prix : la saison, la durée et le lieu de livraison.",
      },
      {
        question: "Le site peut-il être en plusieurs langues ?",
        answer: "Oui. Le français et l’anglais sont le minimum conseillé pour une agence qui reçoit des voyageurs.",
      },
      {
        question: "Peut-on se passer des plateformes de réservation ?",
        answer:
          "Pas du jour au lendemain. Le site sert d’abord à recevoir des demandes directes et à faire revenir vos anciens clients, en plus des plateformes.",
      },
    ],
    relatedServiceSlug: "business-website-development",
    relatedServiceLabel: "Voir la création de site professionnel",
    relatedLandingHref: "/creation-site-web-casablanca",
    relatedLandingLabel: "Création site web Casablanca",
    relatedSlugs: ["creation-site-web-agence-excursions-maroc", "combien-coute-creation-site-web-maroc"],
  },
  {
    ...common,
    slug: "creation-site-web-agence-excursions-maroc",
    coverImage: "/projects/atlasquad.webp",
    coverAlt: "Page d’accueil du site d’excursions en quad AtlasQuad à Marrakech.",
    title: "Création de site web pour agence de voyage et d’excursions au Maroc",
    metaTitle: "Site web agence de voyage et excursions Maroc",
    seoDescription:
      "Site web pour agence de voyage, quad ou excursions au Maroc : pages utiles, réservation directe, langues, prix et exemple d’un site à Marrakech.",
    category: "Tourisme & Excursions · Maroc",
    readingTime: "5 min",
    intro:
      "Les voyageurs comparent les excursions depuis leur téléphone. Un site clair vous apporte des réservations directes, en plus des plateformes.",
    bodyMarkdown: fillPriceTokens(`## Pourquoi avoir son propre site ?

Les plateformes apportent des clients, mais elles prennent une commission et gardent la relation avec le voyageur. Votre site travaille pour vous : il répond aux recherches sur votre nom, rassure avant l’achat et permet de réserver sans intermédiaire.

## Quelles pages prévoir ?

| Page | Ce qu’elle doit dire |
| --- | --- |
| Une page par excursion | Durée, prix par personne, ce qui est inclus, âge minimum |
| Point de départ | Lieu exact, transport depuis l’hôtel, horaires |
| Informations pratiques | Tenue, météo, annulation, niveau demandé |
| Équipe et sécurité | Guides, matériel, consignes |
| Avis et photos | De vraies photos de vos sorties |

## Comment recevoir des réservations directes ?

- Placez un bouton WhatsApp sur chaque excursion, avec le nom de la sortie déjà écrit dans le message.
- Affichez le prix. Un voyageur qui doit demander le prix continue souvent sa recherche.
- Répondez aux questions d’annulation avant le formulaire.
- Demandez un acompte seulement si vos conditions sont clairement écrites.

## Quelles langues choisir ?

Commencez par le français et l’anglais. Ajoutez l’espagnol, l’allemand ou l’italien si vous recevez déjà ces clients et si quelqu’un peut leur répondre.

## L’exemple d’AtlasQuad

[AtlasQuad](/realisations/atlasquad) est un site que j’ai réalisé pour une agence de la Palmeraie de Marrakech. Il présente les sorties en quad, Can-Am, motocross et dromadaire, avec les informations pratiques et un accès direct par téléphone et WhatsApp.

## Combien coûte un site pour une agence d’excursions ?

| Type de site | Prix indicatif | Délai indicatif |
| --- | --- | --- |
| Vitrine avec excursions et WhatsApp, 1 à 5 pages | {{vitrine.ma}} | {{vitrine.weeks}} |
| Site avec réservation et gestion sur mesure | {{webapp.ma}} | {{webapp.weeks}} |

La deuxième langue et les pages supplémentaires s’ajoutent à ces fourchettes. [Estimez votre budget](/devis).

## Comment apparaître sur Google ?

Écrivez une page complète par activité et par lieu, par exemple « quad Palmeraie Marrakech » ou « excursion Essaouira depuis Marrakech ». Complétez votre fiche Google Business Profile et demandez un avis à la fin de chaque sortie, pendant que le client est encore content.

Si vous gérez aussi un hébergement, lisez le [guide pour hôtels et riads](/blog/creation-site-web-hotel).`),
    faqs: [
      {
        question: "Combien coûte un site web pour une agence de voyage au Maroc ?",
        answer: fillPriceTokens(
          "À titre indicatif, de {{vitrine.ma}} pour une vitrine de 1 à 5 pages avec réservation par WhatsApp, hors deuxième langue.",
        ),
      },
      {
        question: "Un site remplace-t-il les plateformes comme GetYourGuide ou Viator ?",
        answer:
          "Non, il les complète. Il permet de recevoir des réservations directes, surtout de voyageurs qui ont déjà vu votre nom ailleurs.",
      },
      {
        question: "Peut-on prendre des réservations sans paiement en ligne ?",
        answer:
          "Oui. Le voyageur choisit une sortie, vous écrit sur WhatsApp et vous confirmez la date. Le paiement peut se faire sur place.",
      },
      {
        question: "Combien de temps faut-il pour créer le site ?",
        answer: fillPriceTokens(
          "Comptez {{vitrine.weeks}} pour une vitrine de 1 à 5 pages, une fois les photos, les prix et les programmes prêts.",
        ),
      },
    ],
    relatedServiceSlug: "business-website-development",
    relatedServiceLabel: "Voir la création de site professionnel",
    relatedLandingHref: "/creation-site-web-marrakech",
    relatedLandingLabel: "Création site web Marrakech",
    relatedSlugs: ["creation-site-web-hotel", "creation-site-web-location-voiture-maroc"],
  },
];
