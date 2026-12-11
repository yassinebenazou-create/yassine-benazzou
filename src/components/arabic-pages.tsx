import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, ExternalLink } from "lucide-react";
import { ArabicDevisEstimator } from "@/components/arabic-devis-estimator";
import { JsonLd } from "@/components/json-ld";
import {
  arabicArticles,
  arabicDevisFaqs,
  arabicProjects,
  arabicStaticPages,
  arabicServices,
  type ArabicPageCopy,
  type ArabicSection,
} from "@/data/arabic-content";
import { blogArticles, getBlogArticle } from "@/data/articles";
import { getProject, projects } from "@/data/projects";
import { services } from "@/data/services";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  caseStudyJsonLd,
  createMetadata,
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/seo";
import { siteConfig, whatsappUrl } from "@/config/site";
import { notFound } from "next/navigation";

const arabicServiceFallbackNames: Record<string, string> = {
  "business-website-development": "إنشاء موقع إلكتروني للشركات",
  ecommerce: "إنشاء متجر إلكتروني",
  "landing-page": "تصميم صفحة هبوط",
  "website-redesign": "إعادة تصميم المواقع",
  "responsive-web-design": "تصميم مواقع متجاوبة",
  "maintenance-seo": "صيانة المواقع وSEO التقني",
};

function SectionCard({ section }: { section: ArabicSection }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
        {section.heading}
      </h2>
      <p className="mt-4 whitespace-pre-line text-base leading-8 text-slate-600">
        {section.body}
      </p>
      {section.bullets ? (
        <ul className="mt-5 space-y-3 border-t border-slate-200 pt-5 text-slate-700">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
              <span className="leading-7">{bullet}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function ArabicCta({ href = "/ar/contact", children }: { href?: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(14,165,233,0.55)] transition hover:-translate-y-0.5 hover:bg-sky-700"
    >
      {children}
      <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

function Hero({
  eyebrow,
  title,
  description,
  actions = true,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: boolean;
}) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <p className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-sky-700">
          <span className="h-2 w-2 rounded-full bg-sky-600" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="max-w-4xl font-display text-balance text-4xl font-bold leading-[1.35] tracking-tight text-slate-900 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-pretty text-base leading-8 text-slate-600 sm:text-lg">
          {description}
        </p>
        {actions ? (
          <div className="mt-7 flex flex-wrap gap-3">
            <ArabicCta>ناقش مشروعك</ArabicCta>
            <ArabicCta href="/ar/devis">قدّر الميزانية</ArabicCta>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function PageBreadcrumb({ label }: { label: string }) {
  return (
    <nav aria-label="مسار التنقل" className="mb-8 flex items-center gap-2 text-sm text-slate-500">
      <Link href="/ar/" className="hover:text-sky-700">الرئيسية</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{label}</span>
    </nav>
  );
}

function ArabicArchive({ kind }: { kind: "services" | "projects" | "articles" }) {
  if (kind === "services") {
    return (
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const copy = arabicServices[service.slug];
          return (
            <Link
              key={service.slug}
              href={`/ar/services/${service.slug}`}
              className="studio-card group rounded-3xl p-6 transition hover:-translate-y-1"
            >
              <p className="text-sm font-semibold text-sky-700">{copy.eyebrow}</p>
              <h2 className="mt-3 text-xl font-bold leading-8 text-slate-900 group-hover:text-sky-700">
                {copy.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-600">{copy.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700">
                تفاصيل الخدمة <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    );
  }

  if (kind === "projects") {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const copy = arabicProjects[project.slug];
          return (
            <Link
              key={project.slug}
              href={`/ar/realisations/${project.slug}`}
              className="studio-card group overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                <Image
                  src={project.image}
                  alt={copy.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized={project.image.endsWith(".svg")}
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <div className="p-5">
                <p className="text-sm font-medium text-sky-700">{copy.industry}</p>
                <h2 className="mt-2 text-xl font-bold text-slate-900 group-hover:text-sky-700">
                  {copy.title}
                </h2>
                <p className="mt-3 leading-7 text-slate-600">{copy.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {blogArticles.map((article) => {
        const copy = arabicArticles[article.slug];
        return (
          <Link
            key={article.slug}
            href={`/ar/blog/${article.slug}`}
            className="studio-card group rounded-3xl p-6"
          >
            <p className="text-sm font-medium text-sky-700">{copy.category}</p>
            <h2 className="mt-3 text-xl font-bold leading-8 text-slate-900 group-hover:text-sky-700">
              {copy.title}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">{copy.description}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700">
              اقرأ الدليل <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export function ArabicStaticPage({ path, page }: { path: string; page: ArabicPageCopy }) {
  const archiveKind =
    path === "/services" ? "services" : path === "/realisations" ? "projects" : path === "/blog" ? "articles" : null;
  const pageLinks = path === "/" ? (
    <div className="grid gap-4 sm:grid-cols-3">
      <Link href="/ar/services" className="studio-card rounded-2xl p-5 font-semibold text-slate-900">استكشف الخدمات</Link>
      <Link href="/ar/realisations" className="studio-card rounded-2xl p-5 font-semibold text-slate-900">شاهد الأعمال</Link>
      <Link href="/ar/blog" className="studio-card rounded-2xl p-5 font-semibold text-slate-900">اقرأ الأدلة</Link>
    </div>
  ) : null;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "الرئيسية", href: "/ar/" },
          ...(path === "/" ? [] : [{ name: page.title, href: `/ar${path}` }]),
        ])}
      />
      {path === "/devis" ? <JsonLd data={faqJsonLd(arabicDevisFaqs)} /> : null}
      <Hero eyebrow={page.eyebrow} title={page.title} description={page.intro} />
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb label={page.title} />
          {archiveKind ? (
            <ArabicArchive kind={archiveKind} />
          ) : (
            <div className="space-y-6">
              {path === "/contact" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <a
                    href={whatsappUrl("مرحباً ياسين، أود مناقشة مشروع موقع إلكتروني.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-card rounded-3xl p-6 font-semibold text-sky-700"
                  >
                    تواصل عبر واتساب
                  </a>
                  {!siteConfig.isEmailPlaceholder ? (
                    <a href={`mailto:${siteConfig.email}`} className="studio-card rounded-3xl p-6 font-semibold text-sky-700">
                      أرسل بريداً إلكترونياً
                    </a>
                  ) : null}
                </div>
              ) : null}
              {page.sections.map((section) => <SectionCard key={section.heading} section={section} />)}
              {pageLinks}
            </div>
          )}
          {path === "/devis" ? <ArabicDevisEstimator /> : null}
          {path === "/devis" ? (
            <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold">أسئلة حول التقدير والأسعار</h2>
              <div className="mt-5 space-y-5">
                {arabicDevisFaqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="font-semibold">{faq.question}</h3>
                    <p className="mt-2 leading-7 text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
          <div className="mt-10 flex flex-wrap gap-3">
            <ArabicCta href="/ar/contact">تواصل بشأن مشروعك</ArabicCta>
            {path !== "/devis" ? <ArabicCta href="/ar/devis">عرض تقدير الأسعار</ArabicCta> : null}
          </div>
        </div>
      </section>
    </>
  );
}

export function ArabicServicePage({ slug }: { slug: string }) {
  const source = services.find((item) => item.slug === slug);
  const copy = arabicServices[slug];
  if (!source || !copy) notFound();

  const path = `/ar/services/${slug}`;
  const breadcrumbItems = [
    { name: "الرئيسية", href: "/ar/" },
    { name: "الخدمات", href: "/ar/services" },
    { name: copy.title, href: path },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbItems)} />
      <JsonLd data={serviceJsonLd({ name: copy.title, description: copy.description, path, language: "ar" })} />
      <Hero eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb label={copy.title} />
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold">ما الذي تتضمنه الخدمة؟</h2>
              <ul className="mt-5 space-y-3">
                {copy.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 leading-7 text-slate-700">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold">الفوائد المتوقعة</h2>
              <ul className="mt-5 space-y-3">
                {copy.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 leading-7 text-slate-700">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-7 space-y-6">
            {copy.sections.map((section) => <SectionCard key={section.heading} section={section} />)}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <ArabicCta href="/ar/contact">اطلب عرضاً مناسباً</ArabicCta>
            <ArabicCta href="/ar/devis">تقدير الميزانية</ArabicCta>
          </div>
        </div>
      </section>
    </>
  );
}

export function ArabicProjectPage({ slug }: { slug: string }) {
  const project = getProject(slug);
  const copy = arabicProjects[slug];
  if (!project || !copy) notFound();

  const path = `/ar/realisations/${slug}`;
  const breadcrumbs = [
    { name: "الرئيسية", href: "/ar/" },
    { name: "الأعمال", href: "/ar/realisations" },
    { name: copy.title, href: path },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={caseStudyJsonLd({
          name: copy.title,
          description: copy.description,
          path,
          image: project.image,
          genre: copy.industry,
          keywords: copy.features,
          liveUrl: project.url,
        })}
      />
      <Hero eyebrow={`${copy.industry} · ${copy.role}`} title={copy.title} description={copy.description} />
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb label={copy.title} />
          <div className="relative mb-8 aspect-video overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <Image
              src={project.image}
              alt={copy.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1152px"
              unoptimized={project.image.endsWith(".svg")}
              className="object-cover object-top"
            />
          </div>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-8 inline-flex items-center gap-2 font-semibold text-sky-700 underline underline-offset-4"
            >
              زيارة الموقع المنشور <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
          <div className="grid gap-6 md:grid-cols-2">
            <SectionCard section={{ heading: "السياق", body: copy.context }} />
            <SectionCard section={{ heading: "الحل", body: copy.solution }} />
            <SectionCard section={{ heading: "أهداف المشروع", body: "نطاق العمل ركّز على الأهداف التالية:", bullets: copy.objectives }} />
            <SectionCard section={{ heading: "التسليمات الأساسية", body: "العناصر الموثقة في هذه الدراسة:", bullets: copy.features }} />
          </div>
          <div className="mt-9">
            <ArabicCta href="/ar/contact">ناقش مشروعاً مشابهاً</ArabicCta>
          </div>
        </div>
      </section>
    </>
  );
}

export function ArabicArticlePage({ slug }: { slug: string }) {
  const article = getBlogArticle(slug);
  const copy = arabicArticles[slug];
  if (!article || !copy) notFound();

  const path = `/ar/blog/${slug}`;
  const breadcrumbs = [
    { name: "الرئيسية", href: "/ar/" },
    { name: "المقالات", href: "/ar/blog" },
    { name: copy.title, href: path },
  ];
  const faqItems = copy.faqs;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={articleJsonLd({
          headline: copy.title,
          description: copy.description,
          path,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          inLanguage: "ar",
        })}
      />
      {faqItems.length ? <JsonLd data={faqJsonLd(faqItems)} /> : null}
      <Hero eyebrow={copy.category} title={copy.title} description={copy.intro} actions={false} />
      <article className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <PageBreadcrumb label={copy.title} />
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
            <span>بقلم ياسين بنعزو</span>
            <span>آخر تحديث: {article.updatedAt}</span>
          </div>
          {article.coverImage ? (
            <div className="relative mb-8 aspect-video overflow-hidden rounded-3xl bg-slate-200">
              <Image
                src={article.coverImage}
                alt={copy.coverAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 896px"
                unoptimized={article.coverImage.endsWith(".svg")}
                className="object-cover"
              />
            </div>
          ) : null}
          <div className="space-y-6">
            {copy.sections.map((section) => <SectionCard key={section.heading} section={section} />)}
          </div>
          {faqItems.length ? (
            <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold">أسئلة شائعة</h2>
              <div className="mt-5 space-y-5">
                {faqItems.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                    <p className="mt-2 leading-7 text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
          <aside className="mt-8 rounded-3xl border border-sky-200 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold">تحتاج إلى مساعدة في مشروعك؟</h2>
            <p className="mt-3 leading-7 text-slate-600">
              اطلع على الخدمة المناسبة أو أرسل تفاصيل احتياجك للحصول على تقدير أولي.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ArabicCta href={`/ar/services/${article.relatedServiceSlug}`}>
                {arabicServiceFallbackNames[article.relatedServiceSlug] ?? "الخدمات"}
              </ArabicCta>
              <ArabicCta href="/ar/contact">تواصل معي</ArabicCta>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}

export function arabicStaticMetadata(path: string) {
  const page = arabicStaticPages[path];
  return page
    ? createMetadata({
        title: page.metaTitle,
        absoluteTitle: page.metaTitle,
        description: page.description,
        path: `/ar${path === "/" ? "/" : path}`,
        language: "ar",
        locale: "ar_MA",
      })
    : {};
}

export function arabicServiceMetadata(slug: string) {
  const copy = arabicServices[slug];
  return copy
    ? createMetadata({
        title: copy.metaTitle,
        absoluteTitle: copy.metaTitle,
        description: copy.description,
        path: `/ar/services/${slug}`,
        language: "ar",
        locale: "ar_MA",
      })
    : {};
}

export function arabicProjectMetadata(slug: string) {
  const copy = arabicProjects[slug];
  return copy
    ? createMetadata({
        title: copy.title,
        absoluteTitle: copy.title,
        description: copy.description,
        path: `/ar/realisations/${slug}`,
        language: "ar",
        locale: "ar_MA",
      })
    : {};
}

export function arabicArticleMetadata(slug: string) {
  const article = getBlogArticle(slug);
  const copy = arabicArticles[slug];
  return article && copy
    ? createMetadata({
        title: copy.metaTitle,
        absoluteTitle: copy.metaTitle,
        description: copy.description,
        path: `/ar/blog/${slug}`,
        language: "ar",
        locale: "ar_MA",
        image: article.coverImage,
        type: "article",
        publishedTime: article.publishedAt,
        modifiedTime: article.updatedAt,
      })
    : {};
}
