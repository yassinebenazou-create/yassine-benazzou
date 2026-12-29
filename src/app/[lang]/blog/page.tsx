import { JsonLd } from "@/components/json-ld";
import { BlogArchiveView } from "@/components/sections/blog-archive-view";
import { requireFrench } from "@/i18n/server";
import { blogArticles } from "@/data/articles";
import { breadcrumbJsonLd, createMetadata, pageJsonLd } from "@/lib/seo";

export const metadata = createMetadata({
  lang: "fr",
  title: "Guides Web, Prix & SEO Maroc / France",
  absoluteTitle: "Guides Web, Prix & SEO Maroc / France | Yassine Benazzou",
  description:
    "Guides pratiques pour PME au Maroc et en France : prix création site web Maroc, taux horaire développeur freelance, Next.js vs WordPress et site vitrine.",
  path: "/blog",
  locale: "fr_FR",
  keywords: [
    "prix création site web Maroc",
    "tarif création site web Maroc",
    "création site web hôtel",
    "création site web expert comptable",
    "freelance ou agence web Maroc",
    "taux horaire développeur web freelance",
  ],
});

export default async function BlogPage() {
  await requireFrench();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: "Accueil", href: "/" },
            { name: "Blog", href: "/blog" },
          ],
          "fr",
        )}
      />
      <JsonLd
        data={pageJsonLd({
          type: "Blog",
          name: "Guides Web, Prix & SEO",
          path: "/blog",
          lang: "fr",
          items: blogArticles.map((item) => ({ name: item.title, path: `/blog/${item.slug}` })),
        })}
      />
      <BlogArchiveView />
    </>
  );
}
