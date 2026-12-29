import { ContactPageView } from "@/components/sections/contact-page-view";
import { JsonLd } from "@/components/json-ld";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata, pageJsonLd } from "@/lib/seo";

export async function generateMetadata() {
  const lang = await getLocale();
  return lang === "fr"
    ? createMetadata({
        lang,
        title: "Contact & Demande de Devis",
        description:
          "Contactez Yassine Benazzou, développeur web freelance à El Jadida, au Maroc : formulaire, téléphone ou WhatsApp pour parler de votre site et demander un devis.",
        path: "/contact",
      })
    : createMetadata({
        lang,
        title: "Contact & Project Quote",
        description:
          "Contact Yassine Benazzou, freelance web developer in El Jadida, Morocco, by form, phone, or WhatsApp to discuss your website and request a quote.",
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
      <JsonLd data={pageJsonLd({ type: "ContactPage", name: "Contact", path: "/contact", lang })} />
      <ContactPageView />
    </>
  );
}
