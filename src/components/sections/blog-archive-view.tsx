"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Container } from "@/components/ui";
import { blogArticles } from "@/data/articles";

const articleImages: Record<string, string> = {
  "combien-coute-creation-site-web-maroc": "/projects/nutritionniste-agadir.jpg",
  "site-vitrine-ou-ecommerce-lequel-choisir": "/projects/gostostore.jpg",
  "pourquoi-choisir-nextjs-pour-site-web": "/profile/coveragence.png",
  "comment-choisir-developpeur-web-freelance": "/projects/customcar.jpg",
  "creation-site-web-hotel": "/projects/atlasquad.jpg",
  "creation-site-web-expert-comptable": "/projects/montblanc-dental-center.jpg",
  "freelance-ou-agence-web-maroc": "/projects/eleva-design.jpg",
};

export function BlogArchiveView() {
  const { language } = useLanguage();
  const isFrench = language === "fr";

  return (
    <section className="min-h-[75vh] bg-slate-100 pb-20 pt-28 sm:pb-24 sm:pt-32">
      <Container>
        <h1 className="font-display mb-10 text-4xl font-bold tracking-tight text-[#173652] sm:mb-14 sm:text-5xl">
          Blog
        </h1>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {blogArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_12px_35px_-28px_rgba(15,23,42,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-28px_rgba(15,23,42,0.32)]"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="relative block aspect-[4/3] overflow-hidden bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                aria-label={article.title}
              >
                <Image
                  src={articleImages[article.slug] ?? "/profile/coveragence.png"}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </Link>

              <div className="flex flex-1 flex-col items-start p-6 sm:p-7">
                <span className="inline-flex rounded-[4px] bg-[#173652] px-3 py-2 text-xs font-bold uppercase tracking-wide text-white">
                  {article.category}
                </span>
                <h2 className="font-display mt-5 text-xl font-bold leading-snug text-[#173652] sm:text-2xl">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="rounded-sm transition-colors hover:text-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    {article.title}
                  </Link>
                </h2>
                <Link
                  href={`/blog/${article.slug}`}
                  className="mt-auto inline-flex min-h-12 items-center gap-3 rounded-[4px] bg-[#0050fe] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#003fc7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0050fe] focus-visible:ring-offset-2"
                >
                  <span>{isFrench ? "Lire l’article" : "Read More"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
