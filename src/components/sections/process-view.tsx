"use client";

import { Code2, MessageCircle, PencilRuler, Rocket } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FinalCta } from "@/components/sections/home-sections";
import { ButtonLink, Container, PageHero, SectionHeader } from "@/components/ui";

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: { en: "Discovery call", fr: "Appel découverte" },
    description: {
      en: "We discuss your business, audience, goals, timeline, and the pages your project needs.",
      fr: "Nous échangeons sur votre activité, vos clients, vos objectifs, vos délais et les pages nécessaires.",
    },
  },
  {
    icon: PencilRuler,
    number: "02",
    title: { en: "Strategy and design", fr: "Stratégie et design" },
    description: {
      en: "I shape the site structure and visual direction around your content and customer journey.",
      fr: "Je définis la structure du site et sa direction visuelle selon vos contenus et le parcours client.",
    },
  },
  {
    icon: Code2,
    number: "03",
    title: { en: "Development", fr: "Développement" },
    description: {
      en: "Your approved design becomes a responsive website, with progress shared through previews.",
      fr: "Le design validé devient un site responsive, avec des aperçus partagés pendant le développement.",
    },
  },
  {
    icon: Rocket,
    number: "04",
    title: { en: "Optimization and launch", fr: "Optimisation et lancement" },
    description: {
      en: "I check the experience across devices, prepare the SEO basics, and help bring the site live.",
      fr: "Je vérifie le site sur plusieurs écrans, prépare les bases SEO et vous accompagne à la mise en ligne.",
    },
  },
];

export function ProcessView() {
  const { language } = useLanguage();
  const isFrench = language === "fr";

  return (
    <>
      <PageHero
        eyebrow={isFrench ? "Notre méthode" : "Our process"}
        title={isFrench ? "Un parcours clair, de l’idée au lancement." : "A clear path from first idea to launch."}
        text={
          isFrench
            ? "Chaque étape est définie ensemble pour garder votre projet simple à suivre, du premier échange à la mise en ligne."
            : "Every step is agreed together, keeping your project easy to follow from the first conversation through launch."
        }
      >
        <ButtonLink href="/contact">
          {isFrench ? "Parler de votre projet" : "Discuss your project"}
        </ButtonLink>
      </PageHero>

      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: isFrench ? "Accueil" : "Home", href: "/" },
              { name: isFrench ? "Processus" : "Process", href: "/process" },
            ]}
          />
          <SectionHeader
            eyebrow={isFrench ? "Les étapes" : "The steps"}
            title={isFrench ? "Quatre étapes, un projet bien cadré." : "Four steps, with a clear scope."}
            text={
              isFrench
                ? "Vous savez où en est le projet, ce qui vient ensuite et quand vos retours sont nécessaires."
                : "You know where the project stands, what comes next, and when your feedback is needed."
            }
          />

          <ol className="mt-10 grid gap-5 md:grid-cols-2">
            {steps.map(({ icon: Icon, number, title, description }) => (
              <li key={number} className="studio-card rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold tracking-wide text-sky-700">
                    {number} / {isFrench ? "ÉTAPE" : "STEP"}
                  </span>
                  <Icon className="h-5 w-5 text-sky-600" aria-hidden="true" />
                </div>
                <h2 className="font-display mt-6 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  {title[language]}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
                  {description[language]}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <FinalCta />
    </>
  );
}
