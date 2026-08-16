import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/ui/section-label";

type CaseSectionProps = {
  index: string;
  label: string;
  title?: string;
  children: ReactNode;
};

export function CaseSection({
  index,
  label,
  title,
  children,
}: CaseSectionProps) {
  return (
    <section className="border-b border-border-subtle">
      <Container className="grid gap-8 py-14 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:py-16">
        <SectionLabel index={index}>{label}</SectionLabel>
        <div className="max-w-3xl">
          {title ? (
            <h2 className="mb-6 text-2xl tracking-tight text-foreground md:text-[1.75rem]">
              {title}
            </h2>
          ) : null}
          {children}
        </div>
      </Container>
    </section>
  );
}

type ProseProps = {
  paragraphs: string[];
};

export function CaseProse({ paragraphs }: ProseProps) {
  return (
    <div className="space-y-4 text-base leading-relaxed text-secondary">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
