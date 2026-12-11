import { ArabicProjectPage, arabicProjectMetadata } from "@/components/arabic-pages";
import { projects } from "@/data/projects";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  return arabicProjectMetadata(slug);
}

export default async function ArabicProjectRoute({ params }: { params: Params }) {
  const { slug } = await params;
  return <ArabicProjectPage slug={slug} />;
}
