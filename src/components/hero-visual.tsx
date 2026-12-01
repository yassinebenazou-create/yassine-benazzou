"use client";

import Image from "next/image";
import { Code2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export function HeroVisual() {
  const { language } = useLanguage();
  const isFrench = language === "fr";

  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -left-5 top-16 h-24 w-24 rounded-full bg-sky-500/10 blur-2xl sm:-left-8"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-5 -right-4 h-32 w-32 rounded-full bg-emerald-400/15 blur-3xl"
      />

      <figure className="relative isolate aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/80 bg-slate-100 shadow-[0_32px_90px_-38px_rgba(15,23,42,0.48)] sm:rounded-[2.25rem]">
        <Image
          src="/profile/yassine-benazzou.webp"
          alt={isFrench ? "Portrait professionnel de Yassine Benazzou" : "Professional portrait of Yassine Benazzou"}
          fill
          preload
          sizes="(max-width: 1024px) 92vw, 44vw"
          className="object-cover object-[50%_25%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-slate-950/5 via-transparent to-slate-950/15"
        />

        <div
          className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-white/95 px-3.5 py-2 text-xs font-semibold text-emerald-800 shadow-lg shadow-slate-900/10 backdrop-blur sm:right-6 sm:top-6 sm:px-4 sm:text-sm"
          aria-label={isFrench ? "Disponible pour de nouveaux projets" : "Available for new projects"}
        >
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          {isFrench ? "Disponible" : "Available"}
        </div>

        <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl shadow-slate-950/10 backdrop-blur-xl sm:inset-x-6 sm:bottom-6 sm:rounded-[1.5rem] sm:p-5">
          <p className="font-display text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
            Yassine Benazzou
          </p>
          <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 sm:text-sm">
            <Code2 className="h-4 w-4 text-sky-600" aria-hidden="true" />
            {isFrench ? "Développeur Next.js" : "Next.js Developer"}
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
