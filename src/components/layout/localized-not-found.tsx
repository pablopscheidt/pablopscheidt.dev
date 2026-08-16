"use client";

import { NotFoundView } from "@/components/layout/not-found-view";
import { getDictionary } from "@/i18n/get-dictionary";
import { defaultLocale, isLocale } from "@/i18n/config";
import { usePathname } from "next/navigation";

export function LocalizedNotFound() {
  const pathname = usePathname() ?? "/";
  const segment = pathname.split("/")[1] ?? "";
  const locale = isLocale(segment) ? segment : defaultLocale;
  const dictionary = getDictionary(locale);

  return <NotFoundView copy={dictionary.notFound} homeHref={`/${locale}/`} />;
}
