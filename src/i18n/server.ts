import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, type Locale } from "@/i18n/config";

/** The locale of the page being rendered (from the `[lang]` root segment). */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

/** For pages that only exist in French: the `/en` variant is never published. */
export async function requireFrench(): Promise<void> {
  if ((await getLocale()) !== "fr") notFound();
}
