import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ServiceDetailView } from "@/components/sections/services-views";
import { getAllServiceSlugs, getService } from "@/data/services";
import { localizedPath } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata, serviceJsonLd } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {};
  }

  const lang = await getLocale();

  return createMetadata({
    lang,
    title: service.title[lang],
    description: service.seoDescription[lang],
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: { params: Params }) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }
  const lang = await getLocale();
  if (service.slug !== slug) {
    permanentRedirect(localizedPath(`/services/${service.slug}`, lang));
  }

  const breadcrumbs = [
    { name: lang === "fr" ? "Accueil" : "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.title[lang], href: `/services/${service.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs, lang)} />
      <JsonLd
        data={serviceJsonLd({
          name: service.title[lang],
          description: service.seoDescription[lang],
          path: `/services/${service.slug}`,
          lang,
        })}
      />
      <ServiceDetailView service={service} />
    </>
  );
}
