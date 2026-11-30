"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, ExternalLink, Eye } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { featuredProjects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function HeroVisual() {
  const { language, content } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const visual = content.hero.visual;
  const activeProject = featuredProjects[activeIndex] ?? featuredProjects[0];

  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div className="mb-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm">
        <Image
          src="/profile/coveragence.png"
          alt="Yassine Benazzou"
          width={60}
          height={60}
          className="h-14 w-14 rounded-xl object-cover object-[68%_center]"
        />
        <div>
          <p className="font-display text-sm font-bold text-slate-900">Yassine Benazzou</p>
          <p className="mt-0.5 text-xs text-slate-600">
            {language === "fr" ? "Développeur web freelance · Maroc" : "Freelance web developer · Morocco"}
          </p>
        </div>
      </div>
      <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_28px_75px_-30px_rgba(0,0,0,0.95)]">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-sky-600" />
            <span className="ml-2 text-xs font-medium text-slate-600">
              {visual.headerTitle}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-600/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-700">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-600" />
            {visual.statusBadge}
          </span>
        </div>

        {/* Selected Client Build Switcher */}
        <div
          className="flex flex-wrap gap-1.5 border-b border-slate-200 bg-[#f8fafc] px-4 py-2.5"
          role="tablist"
          aria-label={visual.switchLabel}
        >
          {featuredProjects.map((project, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="hero-preview-panel"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                  active
                    ? "bg-sky-600 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900",
                )}
              >
                {project.name}
              </button>
            );
          })}
        </div>

        {/* Live Project Preview Screen */}
        <div id="hero-preview-panel" role="tabpanel" className="p-4 sm:p-5">
          {activeProject.url ? (
            <a
              href={activeProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-[#ffffff] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Image
                src={activeProject.image}
                alt={
                  language === "fr"
                    ? `Aperçu du site web ${activeProject.name} (${activeProject.industry.fr})`
                    : `Website preview for ${activeProject.name} (${activeProject.industry.en})`
                }
                fill
                preload
                sizes="(max-width: 1024px) 92vw, 44vw"
                unoptimized={activeProject.image.endsWith(".svg")}
                className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#ffffff]/75 opacity-0 md:bg-[#ffffff]/70 md:backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                <span className="inline-flex translate-y-2 items-center gap-2 rounded-full border border-sky-400/50 bg-white/95 px-4 py-2 text-xs font-semibold text-slate-900 transition-all duration-300 group-hover:translate-y-0">
                  <Eye className="h-4 w-4 text-sky-600" />
                  <span>
                    {content.projects.viewLive}
                    <span className="sr-only"> — {activeProject.name}</span>
                  </span>
                </span>
              </div>
            </a>
          ) : (
            <Link
              href={`/realisations/${activeProject.slug}`}
              className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-[#ffffff]"
            >
              <Image
                src={activeProject.image}
                alt={
                  language === "fr"
                    ? `Aperçu du site web ${activeProject.name} (${activeProject.industry.fr})`
                    : `Website preview for ${activeProject.name} (${activeProject.industry.en})`
                }
                fill
                preload
                sizes="(max-width: 1024px) 92vw, 44vw"
                unoptimized={activeProject.image.endsWith(".svg")}
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
              />
            </Link>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-sky-700">
                {activeProject.industry[language]}
              </p>
              <p className="mt-0.5 font-display text-lg font-bold tracking-tight text-slate-900">
                {activeProject.name}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {activeProject.url ? (
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-600/10 px-3.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-600 hover:text-white"
                >
                  <span>
                    {content.projects.viewLive}
                    <span className="sr-only"> — {activeProject.name}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  href={`/realisations/${activeProject.slug}`}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-900 transition hover:border-sky-400/45"
                >
                  <span>{content.projects.caseDetails}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-4">
            {[visual.pillOne, visual.pillTwo, visual.pillThree].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
              >
                <Check className="h-3.5 w-3.5 text-sky-600" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
