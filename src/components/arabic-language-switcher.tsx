"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLocalizedPath } from "@/lib/i18n-routes";

const locales = [
  { code: "en" as const, label: "EN" },
  { code: "fr" as const, label: "FR" },
  { code: "ar" as const, label: "عربي" },
];

export function ArabicLanguageSwitcher() {
  const pathname = usePathname() || "/ar/";

  return (
    <nav
      aria-label="تغيير اللغة"
      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1"
    >
      {locales.map((locale) => (
        <Link
          key={locale.code}
          href={getLocalizedPath(pathname, locale.code)}
          hrefLang={locale.code}
          aria-current={locale.code === "ar" ? "page" : undefined}
          className={`rounded-full px-2.5 py-1.5 font-mono text-xs font-semibold ${
            locale.code === "ar" ? "bg-sky-600 text-white" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {locale.label}
        </Link>
      ))}
    </nav>
  );
}
