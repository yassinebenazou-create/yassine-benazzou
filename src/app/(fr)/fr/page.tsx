import { JsonLd } from "@/components/json-ld";
import { HomeSections } from "@/components/sections/home-sections";
import { faqItems } from "@/data/faq";
import { createMetadata, faqJsonLd } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Développeur Web Freelance au Maroc",
  absoluteTitle: "Développeur Web Freelance au Maroc | Yassine Benazzou",
  description:
    "Yassine Benazzou, développeur web et designer freelance basé à El Jadida. Création de sites professionnels avec Next.js, React et WordPress au Maroc et à distance.",
  path: "/fr/",
  language: "fr",
  locale: "fr_FR",
});

export default function FrenchHomePage() {
  return (
    <>
      <JsonLd
        data={faqJsonLd(
          faqItems.map((item) => ({ question: item.question.fr, answer: item.answer.fr })),
        )}
      />
      <HomeSections />
    </>
  );
}
