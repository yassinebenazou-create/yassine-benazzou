import { calculateDevisEstimate } from "@/data/devis";
import { formatPriceRange } from "@/lib/pricing";

function vitrinePrice(scope: "small" | "medium", market: "ma" | "fr") {
  const { min, max } = calculateDevisEstimate({
    market,
    projectType: "vitrine",
    scope,
    options: [],
    timeline: "standard",
  });
  return formatPriceRange([min, max], market, "fr");
}

export const accountantPrices = {
  smallFr: vitrinePrice("small", "fr"),
  mediumFr: vitrinePrice("medium", "fr"),
  smallMa: vitrinePrice("small", "ma"),
  mediumMa: vitrinePrice("medium", "ma"),
};

const p = accountantPrices;

export const accountantArticleBody = `## Combien coûte un site internet pour un expert-comptable ?

Voici mes fourchettes indicatives. Le devis ferme suit un premier échange sur vos missions, vos pages et vos contenus.

| Site du cabinet | France | Maroc | Délai indicatif |
| --- | --- | --- | --- |
| Essentiel, 1 à 5 pages | ${p.smallFr} | ${p.smallMa} | 2 à 3 semaines |
| Complet, 6 à 12 pages | ${p.mediumFr} | ${p.mediumMa} | 3 à 5 semaines |

En France, plusieurs prestataires affichent des prix de départ entre environ 1 700 € et 4 000 € HT pour ce type de site (relevé de décembre 2026). Comparez toujours le nombre de pages, la rédaction des textes, l’hébergement et la maintenance, car tous les prix ne couvrent pas la même chose.

[Estimez votre budget en deux minutes](/devis) ou [voyez les tarifs détaillés](/tarifs).

## Quelles pages prévoir pour un cabinet comptable ?

Un dirigeant cherche d’abord à savoir si vous traitez sa situation. Une page par type de client répond mieux qu’une longue liste de missions.

| Votre client | Ce qu’il veut savoir | La page à prévoir |
| --- | --- | --- |
| Créateur d’entreprise | Quel statut choisir, quelles démarches, quel prévisionnel | Accompagnement à la création |
| TPE et PME | Tenue comptable, paie, bilan, conseil fiscal | Missions pour les entreprises |
| Indépendant et profession libérale | Déclarations simples et outils faciles | Offre pour indépendants |
| Client actuel | Déposer une pièce, joindre son interlocuteur | Accès à l’espace client |

Ajoutez une page qui présente les experts-comptables et l’équipe avec de vraies photos, puis une page contact avec l’adresse, le téléphone et les horaires.

## Qu’est-ce qui donne des demandes de rendez-vous ?

- Un titre qui dit pour qui vous travaillez et dans quelle ville.
- Un bouton de rendez-vous visible sur chaque page, y compris sur téléphone.
- Un formulaire court : statut de l’entreprise, effectif, besoin principal.
- Des réponses claires aux questions que vos clients posent déjà par téléphone.
- Un site rapide et lisible sur mobile, sans publicité ni fenêtre qui gêne la lecture.

## Comment être trouvé sur Google par des clients de votre ville ?

Commencez par votre fiche Google Business Profile, avec la même adresse et le même téléphone que sur le site. Créez ensuite une page pour chaque mission importante et citez les villes où vous travaillez vraiment.

Quelques articles utiles valent mieux que beaucoup de textes copiés. Par exemple : « Quel statut pour un consultant ? » ou « Quand passer à la TVA ? ». Vous connaissez les réponses, je m’occupe de la structure et de la mise en ligne.

## Un expert-comptable peut-il faire la promotion de son cabinet en ligne ?

En France, la communication du cabinet est autorisée, mais elle reste encadrée par le code de déontologie de la profession. Restez factuel, évitez les comparaisons avec vos confrères et faites valider vos textes en cas de doute auprès de votre conseil régional de l’Ordre.

Le site doit aussi comporter des mentions légales et une politique de confidentialité, surtout s’il a un formulaire. Au Maroc, la collecte de données personnelles relève de la loi 09-08 et de la CNDP.

## Comment se passe la création du site ?

- Premier appel : vos clients, vos missions et ce que le site doit vous apporter.
- Plan des pages et design, que vous validez avant le développement.
- Développement, avec un lien pour suivre l’avancement.
- Mise en ligne, avec le domaine et les accès au nom du cabinet.

Je suis développeur web freelance, basé à El Jadida au Maroc. Je travaille à distance avec les cabinets en France, en français et sur des horaires proches des vôtres. [Voir comment je travaille avec la France](/creation-site-web-france) ou [parcourir mes réalisations](/realisations).`;
