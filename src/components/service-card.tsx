"use client";

import Link from "@/components/localized-link";
import {
  ArrowRight,
  Laptop,
  RefreshCw,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import type { Service, ServiceIconKey } from "@/data/services";
import { cn } from "@/lib/utils";

const icons: Record<ServiceIconKey, typeof Laptop> = {
  monitor: Laptop,
  shopping: ShoppingBag,
  rocket: Rocket,
  refresh: RefreshCw,
  smartphone: Smartphone,
  shield: ShieldCheck,
};

/** Glossy "3D" icon tile. A rendered illustration can replace it later. */
export function ServiceIconOrb({
  icon,
  size = "md",
}: {
  icon: ServiceIconKey;
  size?: "sm" | "md" | "lg";
}) {
  const Icon = icons[icon];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "icon-orb shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-4deg]",
        size === "sm" && "h-12 w-12 rounded-2xl",
        size === "md" && "h-16 w-16",
        size === "lg" && "h-20 w-20 rounded-[1.6rem]",
      )}
    >
      <Icon
        className={cn(size === "sm" ? "h-5 w-5" : size === "md" ? "h-7 w-7" : "h-9 w-9")}
        strokeWidth={2}
      />
    </span>
  );
}

/** Compact service card used on the homepage (reference: the four glass service cards). */
export function ServiceTile({ service }: { service: Service }) {
  const { language, content } = useLanguage();

  return (
    <Link
      href={`/services/${service.slug}`}
      className="studio-card group relative flex h-full min-h-[15rem] flex-col rounded-[1.75rem] p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:p-6"
    >
      <div className="flex justify-center pb-6 pt-2">
        <ServiceIconOrb icon={service.icon} size="lg" />
      </div>
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-sky-700">
        {service.eyebrow[language]}
      </p>
      <h3 className="font-display mt-1.5 text-lg font-bold leading-snug tracking-tight text-ink">
        {service.title[language]}
      </h3>
      <p className="mt-2 line-clamp-2 pe-10 text-sm leading-relaxed text-slate-600">
        {service.description[language]}
      </p>
      <span
        className="glass-pill absolute bottom-5 end-5 grid h-10 w-10 place-items-center rounded-full text-sky-600 transition group-hover:bg-sky-600 group-hover:text-white sm:bottom-6 sm:end-6"
        aria-hidden="true"
      >
        <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
      </span>
      <span className="sr-only">{content.services.explore}</span>
    </Link>
  );
}

export function ServiceCard({
  service,
  headingLevel = "h3",
}: {
  service: Service;
  headingLevel?: "h2" | "h3";
}) {
  const { language, content } = useLanguage();
  const Heading = headingLevel;

  return (
    <article className="studio-card group flex h-full flex-col rounded-[1.75rem] p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-4">
        <ServiceIconOrb icon={service.icon} />
        <p className="text-xs font-semibold text-sky-700">
          {service.eyebrow[language]}
        </p>
      </div>

      <Heading className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
        {service.title[language]}
      </Heading>
      <p className="mt-3 max-w-md flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">
        {service.description[language]}
      </p>

      <ul className="mt-5 space-y-2 border-t border-white/80 pt-5 text-sm text-slate-700">
        {service.benefits[language].map((benefit) => (
          <li key={benefit} className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/services/${service.slug}`}
        className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sky-600 transition hover:text-sky-700"
      >
        {content.services.explore}
        <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
      </Link>
    </article>
  );
}
