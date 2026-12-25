import { ContactPageView } from "@/components/sections/contact-page-view";
import { JsonLd } from "@/components/json-ld";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const lang = await getLocale();
  return lang === "fr"
    ? createMetadata({
        lang,
        title: "Contact & Demande de Devis",
        description:
          "Contactez Yassine Benazzou, développeur web freelance au Maroc, pour échanger sur votre projet de site web et demander un devis.",
        path: "/contact",
      })
    : createMetadata({
        lang,
        title: "Contact & Project Quote",
        description:
          "Contact Yassine Benazzou, freelance web developer in Morocco, to discuss your website project and request a quote.",
        path: "/contact",
      });
}

export default async function ContactPage() {
  const lang = await getLocale();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: lang === "fr" ? "Accueil" : "Home", href: "/" },
            { name: "Contact", href: "/contact" },
          ],
          lang,
        )}
      />
      <ContactPageView />
    </>
  );
}
