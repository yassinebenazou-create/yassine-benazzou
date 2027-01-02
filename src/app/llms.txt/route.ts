import { siteConfig } from "@/config/site";
import { blogArticles } from "@/data/articles";
import { projectTypeConfigs } from "@/data/devis";
import { allQuestions } from "@/data/questions";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { localizedPath } from "@/i18n/config";
import { priceRangeLabel, weeksLabel } from "@/lib/pricing";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Plain-text summary of the site for AI assistants (https://llmstxt.org), built from the site data. */
export function GET() {
  const link = (title: string, path: string, note?: string) =>
    `- [${title}](${absoluteUrl(localizedPath(path, "en"))})${note ? `: ${note}` : ""}`;

  const body = [
    `# ${siteConfig.fullBrand}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `- Role: ${siteConfig.author.jobTitle}`,
    `- Based in: ${siteConfig.city}, ${siteConfig.country}`,
    `- Works with clients in: ${siteConfig.markets.join(", ")}`,
    "- Project languages: French and English",
    `- Phone / WhatsApp: ${siteConfig.phone}`,
    ...(siteConfig.email ? [`- Email: ${siteConfig.email}`] : []),
    `- LinkedIn: ${siteConfig.socials.linkedin}`,
    "",
    "## Indicative prices",
    "",
    "Base ranges for 1 to 5 pages on a standard timeline. A fixed quote follows a scoping call.",
    "",
    ...projectTypeConfigs.map(
      ({ id, label }) =>
        `- ${label.en}: ${priceRangeLabel(id, "ma", "en")} in Morocco, ${priceRangeLabel(id, "fr", "en")} for France and abroad, ${weeksLabel(id, "en")}`,
    ),
    "",
    "## Questions and answers (in French)",
    "",
    ...allQuestions.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    "## Main pages",
    "",
    link("About", "/a-propos"),
    link("Pricing", "/tarifs"),
    link("Quote estimator (MAD and EUR)", "/devis"),
    link("Process", "/process"),
    link("Contact", "/contact"),
    link("Questions and answers (in French)", "/questions-frequentes"),
    `- [Site en français](${absoluteUrl("/")})`,
    "",
    "## Services",
    "",
    ...services.map((item) => link(item.title.en, `/services/${item.slug}`, item.description.en)),
    "",
    "## Service areas (in French)",
    "",
    link("Création de site web au Maroc", "/creation-site-web-maroc"),
    link("Création de site web à El Jadida", "/creation-site-web-el-jadida"),
    link("Création de site web à Casablanca", "/creation-site-web-casablanca"),
    link("Création de site web à Rabat", "/creation-site-web-rabat"),
    link("Création de site web à Tanger", "/creation-site-web-tanger"),
    link("Création de site web à Marrakech", "/creation-site-web-marrakech"),
    link("Création de site web à Agadir", "/creation-site-web-agadir"),
    link("Référencement SEO au Maroc : prix, délais, agence ou freelance", "/referencement-seo-maroc"),
    link("Référencement SEO à Casablanca", "/referencement-seo-casablanca"),
    link("Référencement SEO à Marrakech", "/referencement-seo-marrakech"),
    link("Développeur web freelance pour la France", "/creation-site-web-france"),
    "",
    "## Case studies",
    "",
    ...projects.map((item) => link(item.name, `/realisations/${item.slug}`, item.summary.en)),
    "",
    "## Guides (in French)",
    "",
    ...blogArticles.map((item) => link(item.title, `/blog/${item.slug}`, item.seoDescription)),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
