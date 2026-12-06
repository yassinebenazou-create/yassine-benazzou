"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "@/components/language-provider";
import { getLocalizedPath } from "@/lib/i18n-routes";

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const { language } = useLanguage();
  return <Link href={getLocalizedPath(href, language)} {...props} />;
}
