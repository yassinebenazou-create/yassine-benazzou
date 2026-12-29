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
        "Création de site web professionnel au Maroc et en France : sites vitrines, boutiques e-commerce et solutions sur mesure pour PME, par un développeur freelance.",
      path: "/",
      keywords,
    });
  }

  return createMetadata({
    lang,
    title: "Business Website Development in Morocco",
    absoluteTitle: "Business Website Development in Morocco | Yassine Benazzou",
    description:
      "Freelance web developer in Morocco. I build websites, online stores, and custom digital solutions that turn visitors into customers, in Morocco and abroad.",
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
