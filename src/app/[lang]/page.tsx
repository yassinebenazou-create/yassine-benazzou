import { JsonLd } from "@/components/json-ld";
import { HomeSections } from "@/components/sections/home-sections";
import { faqItems } from "@/data/faq";
import { getLocale } from "@/i18n/server";
import { createMetadata, faqJsonLd } from "@/lib/seo";

const keywords = [
  "création site web professionnel",
  "création site web Maroc",
  "création site internet entreprise",
  "site web pour PME",
  "développeur web freelance",
  "business website design",
  "website for small business",
  "lead generation website",
  "Freelance Web Developer",
];

export async function generateMetadata() {
  const lang = await getLocale();

  if (lang === "fr") {
    return createMetadata({
      lang,
      title: "Création de Site Web Professionnel pour Entreprises",
      absoluteTitle: "Création de Site Web Professionnel pour Entreprises | Yassine Benazzou",
      description:
        "Création de site web professionnel au Maroc, en France et à l'international : sites vitrines, sites qui génèrent des demandes, boutiques e-commerce et solutions digitales sur mesure pour PME et entrepreneurs.",
      path: "/",
      keywords,
    });
  }

  return createMetadata({
    lang,
    title: "Business Websites & Digital Solutions",
    absoluteTitle: "Business Websites & Digital Solutions | Yassine Benazzou",
    description:
      "I help businesses in Morocco, France, and worldwide build trust online and turn visitors into customers, with strategic website design, e-commerce, and custom digital solutions.",
    path: "/",
    keywords,
  });
}

export default async function Home() {
  const lang = await getLocale();

  return (
    <>
      <JsonLd
        data={faqJsonLd(
          faqItems.map((item) => ({
            question: item.question[lang],
            answer: item.answer[lang],
          })),
        )}
      />
      <HomeSections />
    </>
  );
}
