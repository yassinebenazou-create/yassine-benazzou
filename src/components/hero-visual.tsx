"use client";

import Image from "next/image";
import { useLanguage } from "@/components/language-provider";

function Sparkle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
    </svg>
  );
}

/** Portrait on blue glass shapes, with the code card, glass cube, chrome ring and script note. */
export function HeroVisual() {
  const { language } = useLanguage();
  const isFrench = language === "fr";

  return (
    <div className="hero-visual">
      <div className="hero-blob" aria-hidden="true" />
      <div className="hero-blob-shine" aria-hidden="true" />

      <Image
        src="/profile/yassine-benazzou-cutout.webp"
        alt={isFrench ? "Portrait de Yassine Benazzou, développeur web freelance" : "Portrait of Yassine Benazzou, freelance web developer"}
        width={881}
        height={1100}
        preload
        sizes="(max-width: 1023px) 80vw, 36vw"
        className="hero-photo"
      />

      {/* glossy chrome ring */}
      <svg className="hero-ring hero-float" style={{ ["--float-rotate" as string]: "0deg" }} viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <linearGradient id="heroRingA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#eef0ff" />
            <stop offset=".35" stopColor="#7b86ff" />
            <stop offset=".7" stopColor="#2328d9" />
            <stop offset="1" stopColor="#c7ccff" />
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="100" rx="70" ry="84" transform="rotate(32 100 100)" fill="none" stroke="url(#heroRingA)" strokeWidth="22" />
        <ellipse cx="100" cy="100" rx="70" ry="84" transform="rotate(32 100 100)" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeDasharray="60 380" />
      </svg>

      <div className="hero-code-card glass hero-float" style={{ ["--float-rotate" as string]: "-8deg" }}>
        <svg viewBox="0 0 52 34" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 7 3 17l11 10M38 7l11 10-11 10M30 3l-8 28" />
        </svg>
        {isFrench ? "Code propre" : "Clean Code"}
        <br />
        {isFrench ? "Meilleures performances" : "Better Performance"}
      </div>

      <svg className="hero-cube hero-float" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <linearGradient id="heroCubeA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9ceff" /><stop offset="1" stopColor="#5a63ff" /></linearGradient>
          <linearGradient id="heroCubeB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4b55ff" /><stop offset="1" stopColor="#1d22c9" /></linearGradient>
          <linearGradient id="heroCubeC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef0ff" /><stop offset="1" stopColor="#8f98ff" /></linearGradient>
        </defs>
        <path d="M60 10 104 32 60 54 16 32z" fill="url(#heroCubeC)" opacity=".95" />
        <path d="M16 32 60 54v52L16 84z" fill="url(#heroCubeA)" opacity=".9" />
        <path d="M104 32 60 54v52l44-22z" fill="url(#heroCubeB)" opacity=".92" />
        <path d="M60 10 104 32 60 54 16 32z M60 54v52" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
      </svg>

      <div className="hero-script font-script" aria-hidden="true">
        {isFrench ? "Réalisez" : "Build"}
        <br />
        &nbsp;{isFrench ? "Votre Rêve" : "Your Dream"}
        <svg viewBox="0 0 130 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M3 13C40 8 90 4 127 3" />
        </svg>
      </div>

      <Sparkle className="hero-spark" style={{ left: "-4%", top: "4%" }} />
      <Sparkle className="hero-spark" style={{ right: "-3%", top: "44%" }} />
    </div>
  );
}
