import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ServiceDetailView } from "@/components/sections/services-views";
import { getAllServiceSlugs, getService } from "@/data/services";
import { breadcrumbJsonLd, createMetadata, serviceJsonLd } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) return {};

  return createMetadata({
    title: service.title.fr,
    description: service.seoDescription.fr,
    path: `/fr/services/${service.slug}`,
    language: "fr",
    locale: "fr_FR",
  });
}

export default async function FrenchServicePage({ params }: { params: Params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", href: "/fr/" },
          { name: "Services", href: "/fr/services" },
          { name: service.title.fr, href: `/fr/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: service.title.fr,
          description: service.seoDescription.fr,
          path: `/fr/services/${service.slug}`,
          language: "fr",
        })}
      />
      <ServiceDetailView service={service} />
    </>
  );
}
