# Design System — Yassine Benazzou Portfolio

This document is the single source of truth for the visual design, typography, spacing, components, and motion behavior across all pages of `yassinebenazzou.com`.

---

## 1. Aesthetic Direction

**Lavender Glass Studio** — a light, airy canvas of soft lavender and blue gradients with frosted-glass cards (`.glass-card`, `.studio-card`), white hairline borders, soft blue glows, and an electric indigo-blue accent. The hero pairs a very large expanded display name with a portrait framed by decorative "3D" shapes (blue swirl, glass ring, glass cube, sparkles, a "Clean Code" glass card and a handwritten accent line), drawn in CSS/SVG so they can be swapped for rendered images later.

---

## 2. Color Palette & Roles

| Token | Value | Role |
| --- | --- | --- |
| `--background` | `#f4f5ff` | Page canvas, layered with lavender radial gradients on `body` |
| Glass surface | `linear-gradient(150deg, rgba(255,255,255,.82), rgba(255,255,255,.5))` + `backdrop-filter: blur(18px)` | Cards, stats strip, page heroes |
| Glass border | `rgba(255,255,255,.9)` | 1px card borders |
| `--foreground` / `ink` | `#0b0c22` | Headings, dark CTA ("Request a Quote" in the navbar) |
| `sky-600` (accent) | `#2524f8` | Primary accent, gradient buttons, active nav pill, links |
| `sky-500` / `sky-700` | `#4b4dfb` / `#1b17d6` | Gradient stops, hover states |
| `sky-900` | `#14135e` | Deep indigo (footer and contact band gradients) |
| Body copy | `slate-600` | Paragraphs |

The Tailwind `sky-*` scale is remapped in `globals.css` to the indigo-blue palette, so every `sky-*` class follows the brand colour.

---

## 3. Typography

Loaded via `next/font/google` in `src/app/[lang]/layout.tsx`:

- **Display (`--font-display`)**: `Archivo` (variable weight + width). Headings use 700–900; the hero name uses `.hero-name` (expanded width, tight tracking) and `.text-gradient-blue`.
- **Body & UI (`--font-sans`)**: `Plus Jakarta Sans` (`400`–`700`).
- **Script (`--font-script`)**: `Caveat` (`600`), only for the decorative hero accent line.
- **Monospace (`--font-mono`)**: `JetBrains Mono`, for stack pills, URLs and the `</>` glyph.

---

## 4. Layout & Spacing Rhythm

- **Container**: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Section Vertical Padding**: `py-24 sm:py-28 lg:py-32` on homepage sections; `py-20 sm:py-24` on secondary pages.
- **Grid Philosophy**: Avoid uniform 3-column card grids. Alternate between:
  - Asymmetrical 2-column hero (`1.1fr / 0.9fr`)
  - 12-column Bento grids (`md:col-span-7` + `md:col-span-5`)
  - 6-column responsive showcase grid (`2 + 3` on desktop, `2 + 2 + 1` on tablet, `1` col on mobile)
  - Sticky split editorial lists (`0.42fr / 0.58fr`)
  - 2-tier editorial footer (asymmetric contact/studio intro + grouped directory links)
- **Horizontal Overflow**: Protected via `overflow-x: clip` (preserving `position: sticky`).

---

## 5. Component Contracts

- **Navbar (`src/components/navbar.tsx`)**: Floating rounded glass bar, BrandLogo (`/`), navigation links in a pill group (active link = gradient pill), `EN / FR` switcher, and a dark CTA (`Request a Quote`), plus a full-screen indigo mobile menu.
- **Buttons (`ButtonLink` in `src/components/ui.tsx`)**: `primary` (indigo gradient), `secondary` (glass pill), `dark` (ink) and `ghost`.
- **Service cards (`src/components/service-card.tsx`)**: `ServiceTile` (homepage glass card with a glossy `ServiceIconOrb`, title, two-line description and arrow) and `ServiceCard` (full card on the services page).
- **RTL readiness**: new layout code uses logical utilities (`start-*`, `end-*`, `ms-*`, `pe-*`) and `rtl:-scale-x-100` on arrows, so a right-to-left locale can be added without restyling.
- **TubesBackground (`src/components/TubesBackground/index.tsx`)**: Transparent wrapper around the hero so the page gradient shows through.
- **ProjectCard (`src/components/project-card.tsx`)**: Memoized card with real project screenshot (`loading="lazy"`), `.project-card-lift` hover lift (desktop pointer only), grayscale-to-color transition, image zoom, dark overlay, and animated `Eye` + `"View Live Website"` opening the live URL in a new tab, paired with a secondary case-study link.
- **Buttons & Touch Targets**: All interactive controls meet `min-h-11` / `min-h-12` (`44px–48px+`) with explicit `focus-visible:ring-2 focus-visible:ring-sky-400`. Internal CTAs avoid redundant decorative arrows; `ExternalLink`, `Eye`, `MessageCircle`, `Mail`, and `Send` are used only where functionally meaningful.
- **Icons**: Unboxed inline Lucide icons paired cleanly with copy (no repetitive icon-in-rounded-square boxes).

---

## 6. Motion & SSR Rules

- **SSR Visibility (`src/components/reveal.tsx`)**: All content renders at `opacity: 1` on the server (`initial={false}`), never hidden at `opacity: 0` before hydration.
- **Reduced Motion**: All CSS keyframes (`.animate-float-slow`, `.animate-soft-float`, `.animate-scroll-bounce`) and Framer Motion transforms respect `prefers-reduced-motion: reduce`.
