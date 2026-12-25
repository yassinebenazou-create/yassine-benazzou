import { JsonLd } from "@/components/json-ld";
import { HomeSections } from "@/components/sections/home-sections";
import { faqItems } from "@/data/faq";
import { projects } from "@/data/projects";
import { getLocale } from "@/i18n/server";
import { createMetadata, faqJsonLd } from "@/lib/seo";

const keywords = [
  "développeur web freelance",
  "développeur Next.js freelance",
  "freelance développeur web",
  "freelance Next.js pour projet professionnel",
  "Freelance Web Developer",
  "Freelance Next.js Developer",
];

export async function generateMetadata() {
  const lang = await getLocale();

  if (lang === "fr") {
    return createMetadata({
      lang,
      title: "Développeur Web & Next.js Freelance",
      absoluteTitle: "Développeur Web & Next.js Freelance | Yassine Benazzou",
      description:
        "Développeur web et Next.js freelance : création de sites internet professionnels, sites marketing SaaS et boutiques e-commerce au Maroc, en France et à l'international.",
      path: "/",
      keywords,
    });
  }

  return createMetadata({
    lang,
    title: "Freelance Web & Next.js Developer",
    absoluteTitle: "Freelance Web & Next.js Developer | Yassine Benazzou",
    description:
      "Freelance web and Next.js developer building custom business websites, SaaS marketing sites, and e-commerce platforms for Morocco, France, and worldwide.",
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
      <HomeSections projectCount={projects.length} />
    </>
  );
}
