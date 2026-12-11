import { ArabicArticlePage, arabicArticleMetadata } from "@/components/arabic-pages";
import { blogArticles } from "@/data/articles";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return blogArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  return arabicArticleMetadata(slug);
}

export default async function ArabicArticleRoute({ params }: { params: Params }) {
  const { slug } = await params;
  return <ArabicArticlePage slug={slug} />;
}
