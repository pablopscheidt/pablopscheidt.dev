import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Tag } from "@/components/ui/tag";
import type { Dictionary, Project } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { localizedHref } from "@/i18n/path";

type ProjectHeroProps = {
  locale: Locale;
  project: Project;
  copy: Dictionary["case"];
};

export function ProjectHero({ locale, project, copy }: ProjectHeroProps) {
  return (
    <header className="border-b border-border-subtle">
      <div className="mx-auto w-full max-w-container px-5 pt-10 pb-16 sm:px-8 lg:px-10 lg:pt-14 lg:pb-20">
        <Link
          href={localizedHref(locale, "#work")}
          className="group inline-flex min-h-11 items-center gap-2 text-sm text-secondary transition-colors hover:text-foreground"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
          />
          {copy.back}
        </Link>

        <SectionLabel className="mt-10">
          {project.kindLabel}
          {project.company ? ` · ${project.company}` : ""}
        </SectionLabel>

        <h1 className="mt-4 max-w-4xl text-[clamp(2rem,5.4vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-secondary">{project.subtitle}</p>

        <dl className="mt-12 grid gap-6 border-t border-border-subtle pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              {copy.roleLabel}
            </dt>
            <dd className="mt-2 text-sm text-foreground">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              {copy.periodLabel}
            </dt>
            <dd className="mt-2 text-sm text-foreground">{project.period}</dd>
          </div>
          {project.company ? (
            <div>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                {copy.companyLabel}
              </dt>
              <dd className="mt-2 text-sm text-foreground">{project.company}</dd>
            </div>
          ) : (
            <div>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                {copy.typeLabel}
              </dt>
              <dd className="mt-2 text-sm text-foreground">{project.kindLabel}</dd>
            </div>
          )}
          <div>
            <dt className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              {copy.statusLabel}
            </dt>
            <dd className="mt-2 text-sm text-foreground">{project.contextLine}</dd>
          </div>
        </dl>

        <ul className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
