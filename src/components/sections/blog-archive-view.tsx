import { blogArticles } from "@/data/articles";
import { BlogArchiveClient, type BlogCardItem } from "@/components/sections/blog-archive-client";

export function BlogArchiveView() {
  const articles: BlogCardItem[] = blogArticles.map((article) => ({
    slug: article.slug,
    title: article.title,
    category: article.category,
    intro: article.intro,
    cardDescription: article.cardDescription,
    coverImage: article.coverImage,
    coverAlt: article.coverAlt,
  }));

  return <BlogArchiveClient articles={articles} />;
}
