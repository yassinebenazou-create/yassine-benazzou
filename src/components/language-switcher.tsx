"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { languageOptions, useLanguage } from "@/components/language-provider";
import { splitLocale, switchLocaleHref } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** Links between the English and French URLs of the current page. */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { language, content } = useLanguage();
  // Strip the internal /en or /fr prefix so server and client agree on the path.
  const path = splitLocale(usePathname() ?? "/").path;

  return (
    <div
      role="group"
      aria-label={content.nav.languageAria}
      className={cn(
        "inline-flex items-center rounded-full border border-white/90 bg-white/70 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur",
        compact && "w-full justify-between",
      )}
    >
      {languageOptions.map((option) => {
        const active = language === option.code;
        return (
          <NextLink
            key={option.code}
            href={switchLocaleHref(path, option.code)}
            hrefLang={option.htmlLang}
            lang={option.htmlLang}
            aria-current={active ? "true" : undefined}
            title={option.name}
            prefetch={false}
            className={cn(
              "rounded-full text-center font-mono text-xs font-semibold tracking-wider transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
              compact ? "flex-1 py-2.5" : "px-3 py-1.5",
              active
                ? "btn-gradient text-white"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            {option.label}
          </NextLink>
        );
      })}
    </div>
  );
}
