import { ArabicServicePage, arabicServiceMetadata } from "@/components/arabic-pages";
import { services } from "@/data/services";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  return arabicServiceMetadata(slug);
}

export default async function ArabicServiceRoute({ params }: { params: Params }) {
  const { slug } = await params;
  return <ArabicServicePage slug={slug} />;
}
