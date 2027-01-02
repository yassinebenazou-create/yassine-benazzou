import Image from "next/image";
import Link from "@/components/localized-link";
import type { Locale } from "@/i18n/config";
import { articleShots, pagePhotos, photoWidths } from "@/data/photos";
import { cn } from "@/lib/utils";

const photoUrl = (name: string, width: number) => `/photos/${name}-${width}.jpg`;

/** Main photo of a page, with a readable file name, alt text and photographer credit. */
export function PagePhoto({ path, lang = "fr", className }: { path: string; lang?: Locale; className?: string }) {
  const photo = pagePhotos[path];
  if (!photo) return null;
  const caption = photo.caption?.[lang] ?? photo.caption?.fr;

  return (
    <figure className={className}>
      {/* The source is already resized and compressed, so it skips the Next.js optimizer. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photoUrl(photo.name, 1080)}
        srcSet={photoWidths.map((width) => `${photoUrl(photo.name, width)} ${width}w`).join(", ")}
        sizes="(max-width: 1200px) 92vw, 1100px"
        width={1600}
        height={900}
        alt={photo.alt[lang] ?? photo.alt.fr}
        loading="lazy"
        decoding="async"
        className="aspect-video w-full rounded-[24px] bg-slate-200 object-cover lg:aspect-[2/1]"
      />
      <figcaption className="mt-2.5 text-sm text-slate-600">
        {caption ? `${caption}. ` : ""}
        {lang === "fr" ? "Photo" : "Photo by"} {photo.author}, Unsplash
      </figcaption>
    </figure>
  );
}

/** Screenshot of a real project, linked to its case study. */
export function ArticleShot({ slug, className }: { slug: string; className?: string }) {
  const shot = articleShots[slug];
  if (!shot) return null;
  return (
    <figure className={cn("py-2", className)}>
      <Link href={shot.href} className="block overflow-hidden rounded-[20px] border border-slate-200 bg-slate-100">
        <Image src={shot.src} alt={shot.alt} width={1600} height={750} sizes="(max-width: 900px) 92vw, 840px" className="h-auto w-full" />
      </Link>
      <figcaption className="mt-2.5 text-sm text-slate-600">
        <Link href={shot.href} className="underline underline-offset-4 hover:text-sky-700">{shot.caption}</Link>
      </figcaption>
    </figure>
  );
}
