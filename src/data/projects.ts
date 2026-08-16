export const projectSlugs = ["connect-auto", "magazord", "maxbot"] as const;

export type ProjectSlug = (typeof projectSlugs)[number];

export type ProjectVisualKind = ProjectSlug;

export function isProjectSlug(value: string): value is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(value);
}
