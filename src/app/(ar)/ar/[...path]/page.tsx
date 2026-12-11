import { notFound } from "next/navigation";
import { ArabicStaticPage, arabicStaticMetadata } from "@/components/arabic-pages";
import { arabicStaticPages } from "@/data/arabic-content";

type Params = Promise<{ path: string[] }>;

export function generateStaticParams() {
  return Object.keys(arabicStaticPages)
    .filter((path) => path !== "/")
    .map((path) => ({ path: path.slice(1).split("/") }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { path } = await params;
  return arabicStaticMetadata(`/${path.join("/")}`);
}

export default async function ArabicStaticRoute({ params }: { params: Params }) {
  const { path: segments } = await params;
  const path = `/${segments.join("/")}`;
  const page = arabicStaticPages[path];
  if (!page) notFound();

  return <ArabicStaticPage path={path} page={page} />;
}
