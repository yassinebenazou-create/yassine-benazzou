import { ContactPageView } from "@/components/sections/contact-page-view";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact & Project Quote",
  description:
    "Contact Yassine Benazzou, freelance web developer in Morocco, to discuss your website project and request a quote.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ])}
      />
      <ContactPageView />
    </>
  );
}
