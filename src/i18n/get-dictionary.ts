import { en } from "@/content/en";
import { pt } from "@/content/pt";
import type { Dictionary, Project } from "@/content/types";
import { isProjectSlug, type ProjectSlug } from "@/data/projects";
import type { Locale } from "@/i18n/config";

const dictionaries = {
  en,
  pt,
} as const satisfies Record<Locale, Dictionary>;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getProject(
  locale: Locale,
  slug: string,
): Project | undefined {
  if (!isProjectSlug(slug)) {
    return undefined;
  }

  return getDictionary(locale).projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(
  locale: Locale,
  slug: ProjectSlug,
): {
  previous: Project | null;
  next: Project | null;
} {
  const projects = getDictionary(locale).projects;
  const index = projects.findIndex((project) => project.slug === slug);

  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : null,
  };
}
