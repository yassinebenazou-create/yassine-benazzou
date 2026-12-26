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
      title: "Création de Site Web Professionnel",
      absoluteTitle: "Création de Site Web Professionnel | Yassine Benazzou",
      description:
        "Création de site web professionnel au Maroc et en France : sites vitrines qui génèrent des demandes, boutiques e-commerce et outils sur mesure pour PME.",
      path: "/",
      keywords,
    });
  }

  return createMetadata({
    lang,
    title: "Business Websites & Digital Solutions",
    absoluteTitle: "Business Websites & Digital Solutions | Yassine Benazzou",
    description:
      "Business websites, e-commerce stores, and custom digital tools that help companies in Morocco, France, and worldwide earn trust and turn visitors into clients.",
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
