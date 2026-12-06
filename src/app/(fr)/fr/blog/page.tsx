import { JsonLd } from "@/components/json-ld";
import { BlogArchiveView } from "@/components/sections/blog-archive-view";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Guides Web, Prix & SEO Maroc / France",
  absoluteTitle: "Guides Web, Prix & SEO Maroc / France | Yassine Benazzou",
  description:
    "Guides pratiques pour PME au Maroc et en France : prix création site web Maroc, taux horaire développeur freelance, Next.js vs WordPress et site vitrine.",
  path: "/fr/blog",
  language: "fr",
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

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", href: "/fr/" },
          { name: "Blog", href: "/fr/blog" },
        ])}
      />
      <BlogArchiveView />
    </>
  );
}
