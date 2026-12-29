import { AnswerList } from "@/components/answer-list";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { FinalCta } from "@/components/sections/home-sections";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { whatsappUrl } from "@/config/site";
import { allQuestions, questionGroups } from "@/data/questions";
import { requireFrench } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata, faqJsonLd } from "@/lib/seo";

const path = "/questions-frequentes";

export const metadata = createMetadata({
  lang: "fr",
  title: "Création de site web au Maroc : vos questions",
  absoluteTitle: "Création de Site Web au Maroc : Prix, Délais, Questions",
  description:
    "Prix d'un site web au Maroc, délais, .ma ou .com, paiement en ligne, CNDP, Google : des réponses courtes et directes d'un développeur web freelance.",
  path,
  locale: "fr_MA",
});

const breadcrumbs = [
  { name: "Accueil", href: "/" },
  { name: "Questions fréquentes", href: path },
];

export default async function QuestionsPage() {
  await requireFrench();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs, "fr")} />
      <JsonLd data={faqJsonLd(allQuestions)} />
      <PageHero
        eyebrow="Questions fréquentes"
        title="Créer un site web au Maroc : les réponses à vos questions"
        text="Prix, délais, nom de domaine, paiement, Google. Chaque réponse tient en quelques lignes."
      >
        <ButtonLink href="/devis">Estimer mon budget</ButtonLink>
        <ButtonLink
          href={whatsappUrl("Bonjour Yassine, j'ai une question sur la création de mon site web.")}
          external
          variant="secondary"
        >
          Poser ma question sur WhatsApp
        </ButtonLink>
      </PageHero>

      <section className="bg-[#f8fafc] py-14 sm:py-16">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <nav aria-label="Thèmes" className="flex flex-wrap gap-2.5">
            {questionGroups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-[#ffffff] px-4 text-sm font-semibold text-slate-700 transition hover:border-sky-400/45 hover:text-sky-700"
              >
                {group.title}
              </a>
            ))}
          </nav>
          {questionGroups.map((group) => (
            <div key={group.id} id={group.id} className="scroll-mt-28 pt-12">
              <h2 className="font-display mb-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {group.title}
              </h2>
              <AnswerList items={group.items} />
            </div>
          ))}
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
