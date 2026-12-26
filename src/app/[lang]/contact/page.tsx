import { ContactPageView } from "@/components/sections/contact-page-view";
import { JsonLd } from "@/components/json-ld";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata, webPageJsonLd } from "@/lib/seo";

export async function generateMetadata() {
  const lang = await getLocale();
  return lang === "fr"
    ? createMetadata({
        lang,
        title: "Contact & Demande de Devis",
        description:
          "Contactez Yassine Benazzou, développeur web freelance au Maroc, par WhatsApp, téléphone ou formulaire pour votre projet de site web et un devis.",
        path: "/contact",
      })
    : createMetadata({
        lang,
        title: "Contact & Project Quote",
        description:
          "Contact Yassine Benazzou, freelance web developer in Morocco, by WhatsApp, phone, or the contact form to talk through your website project and get a quote.",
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
      <JsonLd
        data={webPageJsonLd({
          type: "ContactPage",
          name: lang === "fr" ? "Contact & demande de devis" : "Contact & project quote",
          description:
            lang === "fr"
              ? "Contacter Yassine Benazzou pour un projet de site web."
              : "Contact Yassine Benazzou about a website project.",
          path: "/contact",
          lang,
        })}
      />
      <ContactPageView />
    </>
  );
}
