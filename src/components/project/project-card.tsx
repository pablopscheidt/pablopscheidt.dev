import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectVisual } from "@/components/project/project-visual";
import { Tag } from "@/components/ui/tag";
import type { Dictionary, Project } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { localizedHref } from "@/i18n/path";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  locale: Locale;
  project: Project;
  index: number;
  labels: Dictionary["work"];
};

export function ProjectCard({
  locale,
  project,
  index,
  labels,
}: ProjectCardProps) {
  const featured = index === 0;
  const reversed = !featured && index % 2 === 1;
  const href = localizedHref(locale, `/work/${project.slug}`);
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      className={cn(
        "border-t border-border-subtle",
        featured ? "py-14 md:py-20 lg:py-24" : "py-10 md:py-14 lg:py-16",
      )}
    >
      {featured ? (
        <p className="mb-6 font-mono text-[11px] tracking-[0.22em] text-violet uppercase">
          {labels.featured}
        </p>
      ) : null}

      <div
        className={cn(
          "grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12",
          reversed && "lg:[&>*:first-child]:order-2",
        )}
      >
        <div className="flex flex-col lg:col-span-5">
          <p className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase">
            <span className="text-violet">{number}</span>
            <span className="text-border"> / </span>
            {project.kindLabel}
          </p>

          <h3
            className={cn(
              "mt-4 leading-[1.1] font-medium tracking-[-0.03em] text-balance",
              featured
                ? "text-[clamp(1.85rem,3.4vw,2.75rem)]"
                : "text-[clamp(1.55rem,2.8vw,2.2rem)]",
            )}
          >
            <Link
              href={href}
              className="transition-colors hover:text-violet-light"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 text-sm text-secondary sm:text-[15px]">
            {project.subtitle}
          </p>

          <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                {labels.role}
              </dt>
              <dd className="mt-1 text-foreground">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                {labels.period}
              </dt>
              <dd className="mt-1 text-foreground">{project.period}</dd>
            </div>
          </dl>

          {project.company ? (
            <p className="mt-4 text-sm text-secondary">{project.company}</p>
          ) : null}

          <p className="mt-5 max-w-md text-sm leading-relaxed text-secondary">
            {project.summary}
          </p>

          {project.metrics ? (
            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-5 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 text-base tracking-tight text-foreground sm:text-lg">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-5 font-mono text-[11px] tracking-[0.16em] text-violet uppercase">
              {project.contextLine}
            </p>
          )}

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.slice(0, featured ? 8 : 6).map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>

          <Link
            href={href}
            className="group mt-8 inline-flex min-h-11 w-fit items-center gap-2 text-sm text-foreground"
          >
            <span className="underline decoration-transparent underline-offset-[5px] transition-[text-decoration-color] duration-300 group-hover:decoration-violet">
              {labels.readCase}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-violet-light"
            />
          </Link>
        </div>

        <Link
          href={href}
          className="block lg:col-span-7"
          aria-label={`${labels.openCase}: ${project.title}`}
          data-cursor="project"
        >
          <div
            className={cn(
              "project-visual-frame h-full overflow-hidden border border-border",
              featured
                ? "min-h-[320px] md:min-h-[400px] lg:min-h-[520px]"
                : "min-h-[280px] md:min-h-[320px] lg:min-h-[380px]",
            )}
          >
            <ProjectVisual kind={project.visual} />
          </div>
        </Link>
      </div>
    </article>
  );
}
