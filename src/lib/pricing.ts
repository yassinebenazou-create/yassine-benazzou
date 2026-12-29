import { projectTypeConfigs, type EstimatorProjectType } from "@/data/devis";
import type { Locale } from "@/i18n/config";

/**
 * Indicative prices shown on /tarifs, in the FAQs, the blog guides, llms.txt and JSON-LD.
 * They all come from the base ranges of the /devis estimator (1–5 pages, standard timeline),
 * so changing data/devis.ts updates every page at once.
 */
export function basePrice(id: EstimatorProjectType) {
  const config = projectTypeConfigs.find((item) => item.id === id);
  if (!config) throw new Error(`Unknown project type: ${id}`);
  return config.pricing;
}

function formatNumber(value: number, lang: Locale) {
  const separator = lang === "fr" ? "\u00a0" : ",";
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

/** `5 000 à 10 000 MAD` / `MAD 5,000 to 10,000`, or the same in euros. */
export function formatPriceRange(range: [number, number], market: "ma" | "fr", lang: Locale) {
  const [min, max] = range.map((value) => formatNumber(value, lang));
  if (lang === "fr") return `${min} à ${max}\u00a0${market === "ma" ? "MAD" : "€"}`;
  return market === "ma" ? `MAD ${min} to ${max}` : `€${min} to €${max}`;
}

export function priceRangeLabel(id: EstimatorProjectType, market: "ma" | "fr", lang: Locale) {
  return formatPriceRange(basePrice(id)[market], market, lang);
}

/** `Dès 5 000 MAD` / `From MAD 5,000`: lowest indicative price in Morocco. */
export function startingPriceLabel(id: EstimatorProjectType, lang: Locale) {
  const min = formatNumber(basePrice(id).ma[0], lang);
  return lang === "fr" ? `Dès ${min}\u00a0MAD` : `From MAD ${min}`;
}

export function weeksLabel(id: EstimatorProjectType, lang: Locale) {
  const [min, max] = basePrice(id).weeks;
  return lang === "fr" ? `${min} à ${max} semaines` : `${min} to ${max} weeks`;
}

/** Replaces `{{vitrine.ma}}`, `{{ecommerce.fr}}` or `{{redesign.weeks}}` in French editorial content. */
export function fillPriceTokens(text: string) {
  return text.replace(/\{\{(\w+)\.(ma|fr|weeks)\}\}/g, (_, id: string, field: string) =>
    field === "weeks"
      ? weeksLabel(id as EstimatorProjectType, "fr")
      : priceRangeLabel(id as EstimatorProjectType, field as "ma" | "fr", "fr"),
  );
}
