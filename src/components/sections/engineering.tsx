import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { Tag } from "@/components/ui/tag";
import type { Dictionary } from "@/content/types";

type EngineeringProps = {
  copy: Dictionary["engineering"];
};

export function Engineering({ copy }: EngineeringProps) {
  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="border-t border-border-subtle"
    >
      <Container className="py-16 md:py-24 lg:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <SectionLabel index={copy.index}>{copy.label}</SectionLabel>
            <h2
              id="engineering-heading"
              className="mt-4 text-[clamp(1.85rem,4vw,3.15rem)] leading-[1.08] font-medium tracking-[-0.035em]"
            >
              {copy.title}
            </h2>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2">
          {copy.groups.map((group, index) => (
            <li key={group.title} className="bg-background">
              <Reveal delay={index * 0.05}>
                <article className="h-full border-l-2 border-l-transparent px-0 py-8 transition-colors hover:border-l-violet sm:px-8 sm:py-9">
                  <p className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase">
                    <span className="text-violet">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-border"> / </span>
                    {copy.areaLabel}
                  </p>
                  <h3 className="mt-4 text-xl tracking-tight text-foreground">
                    {group.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-secondary">
                    {group.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.tags.map((item) => (
                      <li key={item}>
                        <Tag>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
