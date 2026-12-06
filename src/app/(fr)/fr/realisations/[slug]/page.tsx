import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ProjectDetailView } from "@/components/sections/projects-views";
import { getProject, projects } from "@/data/projects";
import { breadcrumbJsonLd, caseStudyJsonLd, createMetadata } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return createMetadata({
    title: `${project.name} | ${project.projectType.fr}`,
    description: project.summary.fr,
    path: `/fr/realisations/${project.slug}`,
    image: project.image,
    language: "fr",
    locale: "fr_FR",
  });
}

export default async function FrenchProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const keywords = project.technologies.length
    ? project.technologies
    : project.highlights.fr;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", href: "/fr/" },
          { name: "Réalisations", href: "/fr/realisations" },
          { name: project.name, href: `/fr/realisations/${project.slug}` },
        ])}
      />
      <JsonLd
        data={caseStudyJsonLd({
          name: `${project.name} — ${project.projectType.fr}`,
          description: project.summary.fr,
          path: `/fr/realisations/${project.slug}`,
          image: project.image,
          genre: project.industry.fr,
          keywords,
          liveUrl: project.url,
        })}
      />
      <ProjectDetailView project={project} />
    </>
  );
}
