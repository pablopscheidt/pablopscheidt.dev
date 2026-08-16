import type { Metadata } from "next";
import type { Dictionary } from "@/content/types";
import { ogLocale, type Locale } from "@/i18n/config";
import { languageAlternates, localizedPath } from "@/i18n/path";
import { site } from "@/lib/site";

export function buildPageMetadata({
  locale,
  dictionary,
  path = "",
  title,
  description,
  ogType = "website",
}: {
  locale: Locale;
  dictionary: Dictionary;
  path?: string;
  title?: string;
  description?: string;
  ogType?: "website" | "article";
}): Metadata {
  const resolvedDescription = description ?? dictionary.meta.description;
  const url = localizedPath(locale, path);
  const languages = languageAlternates(path);
  const pageTitle = title
    ? title
    : { absolute: dictionary.meta.title };

  return {
    metadataBase: new URL(site.url),
    title: pageTitle,
    description: resolvedDescription,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      type: ogType,
      locale: ogLocale[locale],
      alternateLocale: locale === "en" ? [ogLocale.pt] : [ogLocale.en],
      url,
      siteName: site.shortName,
      title: title ? `${title} — ${site.shortName}` : dictionary.meta.title,
      description: resolvedDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: title ? `${title} — ${site.shortName}` : dictionary.meta.title,
      description: resolvedDescription,
    },
  };
}
