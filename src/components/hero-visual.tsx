"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLanguage } from "@/components/language-provider";

/**
 * Hero portrait: one transparent image that already holds the blue spheres, glass ring,
 * code card and cube. A soft glow sits behind it and the "Build Your Dream" note floats on top.
 */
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
      <div className="hero-glow hero-layer" style={{ ["--depth" as string]: 10 }} aria-hidden="true" />

      <div className="hero-portrait hero-layer" style={{ ["--depth" as string]: 16 }}>
        <Image
          src="/profile/yassine-benazzou-developpeur-web-hero.webp"
          alt={
            isFrench
              ? "Portrait de Yassine Benazzou, développeur web freelance, entouré de formes 3D bleues"
              : "Portrait of Yassine Benazzou, freelance web developer, surrounded by blue 3D shapes"
          }
          width={1536}
          height={1024}
          preload
          sizes="(max-width: 1023px) 100vw, 52vw"
          className="hero-portrait-img"
        />
      </div>

      <div className="hero-script font-script hero-layer" style={{ ["--depth" as string]: 26 }} aria-hidden="true">
        {isFrench ? "Réalisez" : "Build"}
        <br />
        &nbsp;{isFrench ? "Votre Rêve" : "Your Dream"}
        <svg viewBox="0 0 130 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M3 13C40 8 90 4 127 3" />
        </svg>
      </div>
    </div>
  );
}
