import type { MetadataRoute } from "next";
import { projectSlugs } from "@/data/projects";
import { locales } from "@/i18n/config";
import { languageAlternateUrls } from "@/i18n/path";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const homeEntries = locales.map((locale) => ({
    url: `${site.url}/${locale}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: {
      languages: languageAlternateUrls(),
    },
  }));

  const workEntries = locales.flatMap((locale) =>
    projectSlugs.map((slug) => ({
      url: `${site.url}/${locale}/work/${slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: languageAlternateUrls(`/work/${slug}`),
      },
    })),
  );

  return [...homeEntries, ...workEntries];
}
