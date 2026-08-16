import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import type { Dictionary, Project } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { localizedHref } from "@/i18n/path";

type ProjectNavigationProps = {
  locale: Locale;
  previous: Project | null;
  next: Project | null;
  copy: Dictionary["case"];
};

export function ProjectNavigation({
  locale,
  previous,
  next,
  copy,
}: ProjectNavigationProps) {
  return (
    <nav aria-label={copy.navLabel} className="border-t border-border-subtle">
      <Container className="grid md:grid-cols-2">
        {previous ? (
          <Link
            href={localizedHref(locale, `/work/${previous.slug}`)}
            className="group flex min-h-32 flex-col justify-center border-b border-border-subtle py-10 md:border-r md:border-b-0 md:pr-10"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
              <ArrowLeft
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
              />
              {copy.previous}
            </span>
            <span className="mt-3 text-xl tracking-tight text-foreground transition-colors group-hover:text-violet-light">
              {previous.name}
            </span>
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}

        {next ? (
          <Link
            href={localizedHref(locale, `/work/${next.slug}`)}
            className="group flex min-h-32 flex-col justify-center py-10 md:items-end md:pl-10"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
              {copy.next}
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </span>
            <span className="mt-3 text-xl tracking-tight text-foreground transition-colors group-hover:text-violet-light">
              {next.name}
            </span>
          </Link>
        ) : null}
      </Container>
    </nav>
  );
}
