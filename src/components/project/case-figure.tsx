import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/ui/section-label";

type CaseFigureProps = {
  label: string;
  caption: string;
  note?: string;
  children: ReactNode;
};

export function CaseFigure({ label, caption, note, children }: CaseFigureProps) {
  return (
    <section className="border-b border-border-subtle">
      <Container className="grid gap-8 py-12 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:py-14">
        <SectionLabel>{label}</SectionLabel>
        <figure className="min-w-0">
          <figcaption className="mb-5 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
            {caption}
          </figcaption>
          {children}
          {note ? (
            <p className="mt-4 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
              {note}
            </p>
          ) : null}
        </figure>
      </Container>
    </section>
  );
}
