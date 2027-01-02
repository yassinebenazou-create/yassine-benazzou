"use client";

import Link from "@/components/localized-link";
import {
  Megaphone,
  MonitorSmartphone,
  RefreshCw,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import type { Service, ServiceIconKey } from "@/data/services";

const icons: Record<ServiceIconKey, typeof MonitorSmartphone> = {
  monitor: MonitorSmartphone,
  shopping: ShoppingBag,
  rocket: Rocket,
  refresh: RefreshCw,
  smartphone: Smartphone,
  shield: ShieldCheck,
  megaphone: Megaphone,
};

export function ServiceCard({
  service,
  headingLevel = "h3",
}: {
  service: Service;
  headingLevel?: "h2" | "h3";
}) {
  const { language, content } = useLanguage();
  const Icon = icons[service.icon];
  const Heading = headingLevel;

  return (
    <article className="studio-card group flex h-full flex-col rounded-[24px] p-6 sm:p-8">
      <div className="mb-5 flex items-center gap-3">
        <Icon className="h-5 w-5 shrink-0 text-sky-600 transition-transform duration-200 group-hover:scale-110" />
        <p className="text-xs font-medium text-sky-700">
          {service.eyebrow[language]}
        </p>
      </div>

      <Heading className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
        {service.title[language]}
      </Heading>
      <p className="mt-3 max-w-md flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">
        {service.description[language]}
      </p>

      <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm text-slate-700">
        {service.benefits[language].map((benefit) => (
          <li key={benefit} className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/services/${service.slug}`}
        className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-sky-600 transition hover:text-sky-700"
      >
        {content.services.explore}
      </Link>
    </article>
  );
}
