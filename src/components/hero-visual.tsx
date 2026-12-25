"use client";

import Image from "next/image";
import { useLanguage } from "@/components/language-provider";

/** Four-point sparkle used as decoration around the hero. */
function Sparkle({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

/**
 * Hero portrait with the decorative "3D" shapes of the reference design.
 * The shapes are drawn in CSS/SVG so they stay sharp and light; each one can be
 * swapped for a rendered image later without touching the layout.
 */
export function HeroVisual() {
  const { language, content } = useLanguage();
  const isFrench = language === "fr";
  const v = content.hero.visual;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] sm:aspect-[6/5] lg:max-w-none">
      {/* Large blue swirl behind the portrait */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 500"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="hero-swirl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c80ff" />
            <stop offset="55%" stopColor="#2524f8" />
            <stop offset="100%" stopColor="#1610b8" />
          </linearGradient>
          <linearGradient id="hero-swirl-soft" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c7ccff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7c80ff" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path
          d="M150 330c-30-110 40-230 170-250 120-18 220 50 220 150 0 70-50 120-110 140 40-60 30-150-40-190-90-50-210 0-220 110-6 60 20 110 60 140-40-20-70-60-80-100Z"
          fill="url(#hero-swirl)"
          opacity="0.92"
        />
        <path
          d="M90 420c60-40 150-60 250-40s180 10 230-30c-30 70-120 110-230 100S150 430 90 420Z"
          fill="url(#hero-swirl-soft)"
        />
      </svg>

      {/* Glass ring */}
      <div
        aria-hidden="true"
        className="md:animate-float-slow absolute end-[1%] top-[26%] h-[46%] w-[34%] rotate-[-24deg] rounded-full border-[12px] border-white/50 shadow-[inset_0_0_18px_rgba(255,255,255,0.85),0_24px_40px_-20px_rgba(37,36,248,0.6)] sm:border-[16px]"
      >
        <div className="absolute -inset-[12px] rounded-full border-[3px] border-sky-500/45 sm:-inset-[16px]" />
      </div>

      {/* Glass cube */}
      <div
        aria-hidden="true"
        className="md:animate-float-slow absolute bottom-[5%] start-[5%] h-[14%] w-[12%] rotate-[18deg] rounded-2xl border border-white/80 bg-[linear-gradient(140deg,rgba(255,255,255,0.85),rgba(124,128,255,0.55)_45%,rgba(37,36,248,0.85))] shadow-[0_20px_30px_-16px_rgba(37,36,248,0.7)]"
      />

      <Sparkle className="absolute end-[7%] top-[18%] h-5 w-5 text-sky-700 sm:h-6 sm:w-6" />
      <Sparkle className="absolute start-[14%] top-[5%] h-3.5 w-3.5 text-sky-500/80" />

      {/* Portrait */}
      <figure className="absolute inset-x-0 bottom-0 mx-auto h-[90%] w-[56%]">
        <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[2rem] border-[6px] border-white/85 bg-sky-100 shadow-[0_40px_80px_-36px_rgba(20,19,94,0.65)]">
          <Image
            src="/profile/yassine-benazzou.webp"
            alt={isFrench ? "Portrait professionnel de Yassine Benazzou" : "Professional portrait of Yassine Benazzou"}
            fill
            preload
            sizes="(max-width: 640px) 60vw, (max-width: 1024px) 40vw, 26vw"
            className="object-cover object-[50%_22%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-sky-900/25 via-transparent to-transparent" />
        </div>
      </figure>

      {/* "Clean code" glass card */}
      <div
        aria-hidden="true"
        className="glass-card md:animate-float-slow absolute start-0 top-[24%] w-[36%] max-w-[12rem] rotate-[-6deg] rounded-2xl p-3 sm:rounded-3xl sm:p-4"
      >
        <p className="font-mono text-lg font-bold text-sky-600 sm:text-2xl">&lt;/&gt;</p>
        <p className="mt-1 text-xs font-bold text-ink sm:text-sm">{v.codeTitle}</p>
        <p className="text-[0.7rem] leading-snug text-slate-600 sm:text-xs">{v.codeText}</p>
      </div>

      {/* Handwritten accent */}
      <div aria-hidden="true" className="absolute end-0 top-0 max-w-[38%] -rotate-[8deg] text-end">
        <p className="font-script text-2xl leading-[0.95] text-ink sm:text-[2.1rem]">{v.scriptLine}</p>
        <svg viewBox="0 0 160 14" className="ms-auto mt-1 h-3 w-24 text-sky-600 sm:w-32" fill="none">
          <path d="M2 10C40 4 100 2 158 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
