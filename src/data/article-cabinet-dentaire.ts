import { calculateDevisEstimate } from "@/data/devis";
import { formatPriceRange } from "@/lib/pricing";

function vitrinePrice(scope: "small" | "medium") {
  const { min, max } = calculateDevisEstimate({
    market: "ma",
    projectType: "vitrine",
    scope,
    options: [],
    timeline: "standard",
  });
  return formatPriceRange([min, max], "ma", "fr");
}

export const dentalPrices = {
  small: vitrinePrice("small"),
  medium: vitrinePrice("medium"),
};

export const dentalArticleBody = `## Quelles pages prévoir pour un cabinet dentaire ?

J’ai réalisé le site du Montblanc Dental Center, à Marrakech. Voici comment ses pages sont organisées, et à quelle question du patient chacune répond.

| Question du patient | Page du site |
| --- | --- |
| Le cabinet fait-il ce soin ? | Une page par soin : implant, orthodontie, couronne, soins des enfants |
| Qui va me soigner ? | À propos |
| Où est le cabinet, et quand est-il ouvert ? | Contact, avec l’adresse, la carte et les horaires |
| Comment prendre rendez-vous ? | Rendez-vous en ligne, téléphone et WhatsApp |
| Le site existe-t-il en anglais ? | Version anglaise, accessible depuis le menu |

Le menu compte 18 pages en français. Un cabinet qui débute n’a pas besoin d’autant : l’accueil, l’équipe, les soins principaux, le rendez-vous et le contact suffisent.

[Voir le projet Montblanc Dental Center](/realisations/montblanc-dental-center)

## Pourquoi une page par soin ?

Un patient cherche rarement « dentiste » tout court. Il cherche un soin et une ville, par exemple « implant dentaire Marrakech ». Une page qui explique ce soin répond mieux à sa recherche qu’une longue liste sur la page d’accueil.

Chaque page peut rester simple : à qui s’adresse le soin, comment il se déroule, combien de visites prévoir et quelles questions poser au dentiste. Le texte doit être relu par le praticien.

## Combien de temps faut-il ?

La réalisation du site de Montblanc m’a pris une semaine. Le plus difficile a été le backend, la partie que les patients ne voient pas. Le site fonctionne avec WordPress, avec une version anglaise et une page de rendez-vous en ligne ouverte 24h/24.

Pour votre cabinet, prévoyez plutôt 3 à 5 semaines pour 6 à 12 pages. Ce délai comprend les textes, les photos et vos validations, qui prennent souvent plus de temps que le développement.

## Que dit l’Ordre des dentistes sur la publicité ?

Dans un communiqué du 26 novembre 2026, l’Ordre national des médecins dentistes a donné 15 jours aux praticiens pour retirer leurs publicités des réseaux sociaux. Il s’appuie sur les articles 11 et 19 du code de déontologie, qui interdisent la publicité directe ou indirecte ([TelQuel](https://telquel.ma/instant-t/2026/12/03/publicite-sur-les-reseaux-sociaux-lordre-donne-15-jours-aux-dentistes-pour-retirer-leurs-annonces_2021332)).

Les articles de presse que j’ai lus parlent des réseaux sociaux et ne précisent pas ce qui s’applique à un site web. Par prudence, je conseille de :

- décrire les soins de façon factuelle, sans promettre de résultat ;
- éviter les promotions, les superlatifs et les comparaisons avec d’autres cabinets ;
- demander l’avis de l’Ordre avant de publier des témoignages ou des photos avant/après ;
- faire valider les textes par le praticien avant la mise en ligne.

Je suis développeur, pas juriste. En cas de doute, la réponse de votre conseil de l’Ordre est la seule qui compte.

## Quelles données demander dans le formulaire de rendez-vous ?

Demandez le minimum : nom, téléphone, créneau souhaité et motif général choisi dans une liste. Évitez le champ libre où le patient raconte ses symptômes.

Les données de santé sont sensibles et relèvent de la loi 09-08. La CNDP a publié en novembre 2025 un [modèle de demande d’autorisation pour le suivi des patients](https://www.cndp.ma/wp-content/uploads/2025/12/Deliberation-n%c2%b0-D-941-2025-du-28112025-relative-au-modele-de-demande-dautorisation-type-pour-les-traitements-de-suivi-des-patients-20251203.pdf). Vérifiez avec elle la démarche qui correspond à votre formulaire, et ajoutez une politique de confidentialité au site.

## Combien coûte un site pour un cabinet dentaire ?

| Site du cabinet | Prix indicatif | Délai indicatif |
| --- | --- | --- |
| Essentiel, 1 à 5 pages | ${dentalPrices.small} | 2 à 3 semaines |
| Complet, 6 à 12 pages | ${dentalPrices.medium} | 3 à 5 semaines |

La version anglaise et la réservation en ligne sont des options. [Estimez votre budget](/devis) ou [voyez les tarifs détaillés](/tarifs).

## Que préparer avant de commencer ?

- La liste de vos soins, en commençant par ceux que les patients demandent le plus.
- De vraies photos du cabinet et de l’équipe.
- L’adresse, les horaires et le téléphone, identiques à ceux de votre fiche Google.
- Les accès à votre nom de domaine, qui doit être enregistré au nom du cabinet.`;
