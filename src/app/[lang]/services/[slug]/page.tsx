import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ServiceDetailView } from "@/components/sections/services-views";
import { getAllServiceSlugs, getService } from "@/data/services";
import { serviceFaqs } from "@/data/service-faqs";
import { localizedPath } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";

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
    title:
      lang === "fr" && service.slug === "maintenance-seo"
        ? "Référencement SEO Maroc & Maintenance"
        : lang === "fr" && service.slug === "publicite-facebook-instagram"
          ? "Publicité Facebook & Instagram Maroc"
          : service.title[lang],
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
      {serviceFaqs[service.slug] ? <JsonLd data={faqJsonLd(serviceFaqs[service.slug][lang])} /> : null}
      <ServiceDetailView service={service} />
    </>
  );
}
