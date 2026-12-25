"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLanguage } from "@/components/language-provider";

function Sparkle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="sparkG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a92ff" />
          <stop offset="1" stopColor="#2328d9" />
        </linearGradient>
      </defs>
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" fill="url(#sparkG)" />
    </svg>
  );
}

/** Glossy 3D torus drawn in SVG: dark core, lit body, rim light and a specular streak. */
function ChromeRing() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <defs>
        <linearGradient id="ringBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f5ff" />
          <stop offset=".22" stopColor="#a9b0ff" />
          <stop offset=".5" stopColor="#3f49f5" />
          <stop offset=".78" stopColor="#1a1fb8" />
          <stop offset="1" stopColor="#8f98ff" />
        </linearGradient>
        <linearGradient id="ringShade" x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#0c0e5c" stopOpacity=".85" />
          <stop offset=".55" stopColor="#0c0e5c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ringRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".4" stopColor="#fff" stopOpacity=".1" />
          <stop offset=".8" stopColor="#c7ccff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform="rotate(32 110 110)">
        <ellipse cx="110" cy="110" rx="74" ry="90" fill="none" stroke="#1b1f8f" strokeWidth="30" opacity=".35" transform="translate(6 8)" />
        <ellipse cx="110" cy="110" rx="74" ry="90" fill="none" stroke="url(#ringBody)" strokeWidth="28" />
        <ellipse cx="110" cy="110" rx="74" ry="90" fill="none" stroke="url(#ringShade)" strokeWidth="28" />
        <ellipse cx="110" cy="110" rx="86" ry="102" fill="none" stroke="url(#ringRim)" strokeWidth="3" />
        <ellipse cx="110" cy="110" rx="62" ry="78" fill="none" stroke="#0c0e5c" strokeOpacity=".35" strokeWidth="3" />
        <ellipse cx="110" cy="110" rx="78" ry="94" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="4" strokeLinecap="round" strokeDasharray="70 600" strokeDashoffset="-20" />
        <ellipse cx="110" cy="110" rx="70" ry="86" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" strokeDasharray="30 600" strokeDashoffset="-300" />
      </g>
    </svg>
  );
}

/** Frosted glass cube with lit top, two shaded faces, inner glow and bright edges. */
function GlassCube() {
  return (
    <svg viewBox="0 0 140 140" aria-hidden="true">
      <defs>
        <linearGradient id="cubeTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#a9b0ff" /></linearGradient>
        <linearGradient id="cubeLeft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9ceff" /><stop offset="1" stopColor="#5a63ff" /></linearGradient>
        <linearGradient id="cubeRight" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4b55ff" /><stop offset="1" stopColor="#151aa8" /></linearGradient>
        <radialGradient id="cubeGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="72" cy="128" rx="44" ry="8" fill="#1b1f8f" opacity=".22" />
      <path d="M70 14 118 38 70 62 22 38z" fill="url(#cubeTop)" opacity=".96" />
      <path d="M22 38 70 62v56L22 94z" fill="url(#cubeLeft)" opacity=".92" />
      <path d="M118 38 70 62v56l48-24z" fill="url(#cubeRight)" opacity=".94" />
      <ellipse cx="58" cy="70" rx="16" ry="20" fill="url(#cubeGlow)" />
      <path d="M30 44 64 61v10L30 54z" fill="#fff" opacity=".25" />
      <path d="M70 14 118 38 70 62 22 38z" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M70 62v56M22 38v56l48 24 48-24V38" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

/** Portrait on blue glass shapes, with the code card, glass cube, chrome ring and script note. */
export function HeroVisual() {
  const { language } = useLanguage();
  const isFrench = language === "fr";
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  // Pointer parallax: each layer moves by its own depth (see .hero-layer in globals.css).
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    });
  };
  const onPointerLeave = () => {
    cancelAnimationFrame(frame.current);
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  };

  return (
    <div ref={ref} className="hero-visual" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="hero-blob hero-layer" style={{ ["--depth" as string]: 8 }} aria-hidden="true" />
      <div className="hero-blob-shine hero-layer" style={{ ["--depth" as string]: 14 }} aria-hidden="true" />

      <Image
        src="/profile/yassine-benazzou-cutout.webp"
        alt={isFrench ? "Portrait de Yassine Benazzou, développeur web freelance" : "Portrait of Yassine Benazzou, freelance web developer"}
        width={881}
        height={1100}
        preload
        sizes="(max-width: 1023px) 80vw, 36vw"
        className="hero-photo hero-layer"
        style={{ ["--depth" as string]: 4 }}
      />

      <div className="hero-ring hero-layer" style={{ ["--depth" as string]: 30 }}>
        <div className="hero-spin-3d">
          <ChromeRing />
        </div>
      </div>

      <div className="hero-code-card-wrap hero-layer" style={{ ["--depth" as string]: 26 }}>
        <div className="hero-code-card glass hero-float" style={{ ["--float-rotate" as string]: "-8deg" }}>
          <svg viewBox="0 0 52 34" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 7 3 17l11 10M38 7l11 10-11 10M30 3l-8 28" />
          </svg>
          {isFrench ? "Code propre" : "Clean Code"}
          <br />
          {isFrench ? "Meilleures performances" : "Better Performance"}
        </div>
      </div>

      <div className="hero-cube hero-layer" style={{ ["--depth" as string]: 36 }}>
        <div className="hero-float" style={{ ["--float-rotate" as string]: "6deg" }}>
          <GlassCube />
        </div>
      </div>

      <div className="hero-script font-script hero-layer" style={{ ["--depth" as string]: 18 }} aria-hidden="true">
        {isFrench ? "Réalisez" : "Build"}
        <br />
        &nbsp;{isFrench ? "Votre Rêve" : "Your Dream"}
        <svg viewBox="0 0 130 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M3 13C40 8 90 4 127 3" />
        </svg>
      </div>

      <Sparkle className="hero-spark hero-layer" style={{ left: "-4%", top: "4%", ["--depth" as string]: 22 }} />
      <Sparkle className="hero-spark hero-layer" style={{ right: "-3%", top: "44%", ["--depth" as string]: 40 }} />
    </div>
  );
}
