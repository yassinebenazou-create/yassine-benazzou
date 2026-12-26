"use client";

import Image from "next/image";
import Link from "@/components/localized-link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Container } from "@/components/ui";

export type BlogCardItem = {
  slug: string;
  title: string;
  category: string;
  intro: string;
  cardDescription?: string;
  coverImage?: string;
  coverAlt?: string;
};

const articleImages: Record<string, string> = {
  "combien-coute-creation-site-web-maroc": "/projects/nutritionniste-agadir.webp",
  "site-vitrine-ou-ecommerce-lequel-choisir": "/projects/gostostore.webp",
  "site-vitrine-ou-site-ecommerce-maroc": "/projects/gostostore.webp",
  "pourquoi-choisir-nextjs-pour-site-web": "/profile/coveragence.webp",
  "pourquoi-choisir-nextjs-site-web-entreprise-rapide-seo": "/projects/eleva-design.webp",
  "comment-choisir-developpeur-web-freelance": "/blog/developpeur-web-freelance.webp",
  "creation-site-web-hotel": "/blog/site-web-hotel-riad.webp",
  "creation-site-web-expert-comptable": "/blog/site-web-expert-comptable.webp",
  "freelance-ou-agence-web-maroc": "/blog/freelance-ou-agence-web.webp",
};

export function BlogArchiveClient({ articles }: { articles: BlogCardItem[] }) {
  const { language } = useLanguage();
  const isFrench = language === "fr";

  return (
    <section className="min-h-[75vh] bg-slate-100 pb-20 pt-28 sm:pb-24 sm:pt-32">
      <Container>
        <h1 className="font-display mb-10 text-4xl font-bold tracking-tight text-[#173652] sm:mb-14 sm:text-5xl">
          Blog : guides pour créer votre site web
        </h1>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_12px_35px_-28px_rgba(15,23,42,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-28px_rgba(15,23,42,0.32)]"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="relative block aspect-[16/9] overflow-hidden bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                aria-label={article.title}
              >
                <Image
                  src={article.coverImage ?? articleImages[article.slug] ?? "/profile/coveragence.webp"}
                  alt={article.coverAlt ?? ""}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-[#173652]/90 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white shadow-lg backdrop-blur-sm sm:left-5 sm:top-5">
                  {article.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col items-start p-6 sm:p-7">
                <h2 className="font-display line-clamp-2 text-xl font-bold leading-snug text-[#173652] sm:text-2xl">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="rounded-sm transition-colors hover:text-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 sm:text-[0.9375rem]">
                  {article.cardDescription ?? article.intro}
                </p>
                <Link
                  href={`/blog/${article.slug}`}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2b2ff0] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1d22c9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b2ff0] focus-visible:ring-offset-2"
                >
                  <span>{isFrench ? "Lire l’article" : "Read more"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
