import Link from "@/components/localized-link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { PagePhoto } from "@/components/page-photo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import { FinalCta } from "@/components/sections/home-sections";
import { ButtonLink, Container, PageHero, SectionHeader } from "@/components/ui";
import { siteConfig, whatsappUrl } from "@/config/site";
import { breadcrumbJsonLd, faqJsonLd, localServiceJsonLd } from "@/lib/seo";

const seoLinks = [
  { label: "SEO Maroc", href: "/referencement-seo-maroc" },
  { label: "SEO Casablanca", href: "/referencement-seo-casablanca" },
  { label: "SEO Marrakech", href: "/referencement-seo-marrakech" },
];

export type SeoTable = {
  eyebrow: string;
  title: string;
  text: string;
  head: string[];
  rows: string[][];
  note?: string;
};

/** French landing page for an SEO service: short answer, content blocks, tables, FAQ. */
export function SeoServicePage({
  path,
  breadcrumb,
  areaServed,
  eyebrow,
  title,
  text,
  answerTitle,
  answer,
  blocksTitle,
  blocksText,
  blocks,
  tables,
  projects,
  faqs,
  links,
}: {
  path: string;
  breadcrumb: string;
  areaServed: string;
  eyebrow: string;
  title: string;
  text: string;
  answerTitle: string;
  answer: string;
  blocksTitle: string;
  blocksText: string;
  blocks: { title: string; text: string }[];
  tables: SeoTable[];
  projects?: { title: string; items: { name: string; slug: string; note: string }[] };
  faqs: { question: string; answer: string }[];
  links: { label: string; href: string }[];
}) {
  const breadcrumbs = [
    { name: "Accueil", href: "/" },
    { name: breadcrumb, href: path },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs, "fr")} />
      <JsonLd data={localServiceJsonLd({ name: title, description: text, path, areaServed })} />
      <JsonLd data={faqJsonLd(faqs)} />

      <PageHero eyebrow={eyebrow} title={title.replace(/ ([:?!])/g, "\u00a0$1")} text={text}>
        <ButtonLink href="/contact">Demander un avis sur mon site</ButtonLink>
        <ButtonLink href={whatsappUrl()} external variant="secondary">
          <MessageCircle className="h-4 w-4 text-sky-600" />
          <span>WhatsApp · {siteConfig.phone}</span>
        </ButtonLink>
      </PageHero>

      <section className="border-b border-slate-200 bg-[#f8fafc] py-16 sm:py-20">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <div className="rounded-[24px] border border-sky-400/25 bg-sky-600/[0.06] p-6 sm:p-8">
            <p className="text-sm font-semibold text-sky-700">{answerTitle}</p>
            <p className="mt-3 max-w-4xl text-base leading-relaxed text-slate-800 sm:text-lg">{answer}</p>
          </div>
          <PagePhoto path={path} className="mt-10" />

          <div className="mt-14">
            <SectionHeader eyebrow="Le travail" title={blocksTitle} text={blocksText} />
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {blocks.map((block) => (
              <div key={block.title} className="studio-card rounded-[24px] p-6 sm:p-7">
                <h3 className="flex items-start gap-3 font-display text-lg font-bold text-slate-900">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                  <span>{block.title}</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{block.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {tables.map((table) => (
        <section key={table.title} className="border-b border-slate-200 bg-[#ffffff] py-16 sm:py-20">
          <Container>
            <SectionHeader eyebrow={table.eyebrow} title={table.title} text={table.text} />
            <div className="mt-8 overflow-x-auto rounded-[20px] border border-slate-200">
              <table className="w-full text-left text-[13px] sm:text-base">
                <thead className="bg-[#f8fafc] text-slate-900">
                  <tr>
                    {table.head.map((cell) => (
                      <th key={cell} scope="col" className="px-3 py-3 sm:px-5 sm:py-4 font-semibold">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map(([first, ...rest]) => (
                    <tr key={first} className="border-t border-slate-200 align-top">
                      <th scope="row" className="px-3 py-3 sm:px-5 sm:py-4 font-semibold text-slate-900">
                        {first}
                      </th>
                      {rest.map((cell) => (
                        <td key={cell} className="px-3 py-3 sm:px-5 sm:py-4 text-slate-600">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {table.note ? <p className="mt-4 text-sm leading-relaxed text-slate-600">{table.note}</p> : null}
          </Container>
        </section>
      ))}

      {projects ? (
        <section className="border-b border-slate-200 bg-[#f8fafc] py-16 sm:py-20">
          <Container>
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">{projects.title}</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {projects.items.map((item) => (
                <li key={item.slug} className="studio-card rounded-[24px] p-6">
                  <Link
                    href={`/realisations/${item.slug}`}
                    className="font-display text-lg font-bold text-slate-900 hover:text-sky-700"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.note}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="border-b border-slate-200 bg-[#f8fafc] py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
            <div>
              <SectionHeader eyebrow="Questions" title="Vos questions sur le SEO" text="Des réponses courtes, avant de parler de votre site." />
              <div className="mt-8 flex flex-wrap gap-2">
                {[...seoLinks.filter((item) => item.href !== path), ...links].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-slate-200 bg-[#ffffff] px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-sky-400/45 hover:text-sky-700"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
