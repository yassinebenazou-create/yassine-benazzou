"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "@/components/language-provider";
import { localizeHref } from "@/i18n/config";

/**
 * Drop-in replacement for next/link: internal links point to the page in the current
 * language (`/contact` becomes `/en/contact` on English pages). External links are unchanged.
 */
export default function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const { language } = useLanguage();
  const localized = typeof href === "string" ? localizeHref(href, language) : href;
  return <NextLink href={localized} {...props} />;
}
