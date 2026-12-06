import { JsonLd } from "@/components/json-ld";
import { ServicesArchiveView } from "@/components/sections/services-views";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Web Development Services in Morocco",
  absoluteTitle: "Web Development Services | Yassine Benazzou",
  description:
    "Explore business website development, e-commerce builds, website redesigns, and SEO support from a freelance web developer in Morocco.",
  path: "/services",
  keywords: [
    "web development services",
    "business website development Morocco",
    "e-commerce development",
    "website redesign",
    "freelance web developer Morocco",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ])}
      />
      <ServicesArchiveView />
    </>
  );
}
