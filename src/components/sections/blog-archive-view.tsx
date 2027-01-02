import { blogArticles } from "@/data/articles";
import { pagePhotos } from "@/data/photos";
import { BlogArchiveClient, type BlogCardItem } from "@/components/sections/blog-archive-client";

export function BlogArchiveView() {
  const articles: BlogCardItem[] = blogArticles.map((article) => ({
    slug: article.slug,
    title: article.title,
    category: article.category,
    intro: article.intro,
    cardDescription: article.cardDescription,
    photo: pagePhotos[`/blog/${article.slug}`]?.name,
    photoAlt: pagePhotos[`/blog/${article.slug}`]?.alt.fr,
  }));

  return <BlogArchiveClient articles={articles} />;
}
