"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { languageOptions, useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";
import { getLocalizedPath } from "@/lib/i18n-routes";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const { language, content } = useLanguage();

  return (
    <nav
      aria-label={content.nav.languageAria}
      className={cn(
        "inline-flex items-center rounded-full border border-slate-200 bg-[#ffffff]/95 p-1 md:bg-slate-50 md:backdrop-blur",
        compact && "w-full justify-between",
      )}
    >
      {languageOptions.map((option) => {
        const active = language === option.code;
        return (
          <Link
            key={option.code}
            href={getLocalizedPath(pathname || "/", option.code)}
            aria-current={active ? "page" : undefined}
            hrefLang={option.code}
            className={cn(
              "rounded-full font-mono text-xs font-semibold tracking-wider transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
              compact ? "flex-1 py-2.5 text-center" : "px-3 py-1.5",
              active
                ? "bg-sky-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            {option.label}
          </Link>
        );
      })}
    </nav>
  );
}
