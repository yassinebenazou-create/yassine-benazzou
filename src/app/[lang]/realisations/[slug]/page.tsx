import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ProjectDetailView } from "@/components/sections/projects-views";
import { getProject, projects } from "@/data/projects";
import { getLocale } from "@/i18n/server";
import { breadcrumbJsonLd, caseStudyJsonLd, createMetadata } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/** Google cuts descriptions around 160 characters: stop at a whole word before that. */
function shortDescription(text: string) {
  if (text.length <= 160) return text;
  return `${text.slice(0, 156).replace(/[\s,;:]+\S*$/, "")}…`;
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {};
  }

  const lang = await getLocale();

  if (lang === "fr") {
    return createMetadata({
      lang,
      title: `${project.name} | ${project.industry.fr}`,
      absoluteTitle: `${project.name} — Étude de cas | Yassine Benazzou`,
      description: shortDescription(project.summary.fr),
      path: `/realisations/${project.slug}`,
      image: project.image,
    });
  }

  return createMetadata({
    lang,
    title: `${project.name} | ${project.industry.en}`,
    absoluteTitle: project.metaTitle,
    description: project.seoDescription,
    path: `/realisations/${project.slug}`,
    image: project.image,
  });
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const lang = await getLocale();
  const breadcrumbs = [
    { name: lang === "fr" ? "Accueil" : "Home", href: "/" },
    { name: lang === "fr" ? "Projets" : "Projects", href: "/realisations" },
    { name: project.name, href: `/realisations/${project.slug}` },
  ];

  const schemaKeywords =
    project.technologies.length > 0 ? project.technologies : project.highlights[lang];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs, lang)} />
      <JsonLd
        data={caseStudyJsonLd({
          name: `${project.name} — ${project.projectType[lang]}`,
          description: lang === "fr" ? project.summary.fr : project.seoDescription,
          path: `/realisations/${project.slug}`,
          image: project.image,
          genre: project.industry[lang],
          keywords: schemaKeywords,
          liveUrl: project.url,
          lang,
        })}
      />
      <ProjectDetailView project={project} />
    </>
  );
}
