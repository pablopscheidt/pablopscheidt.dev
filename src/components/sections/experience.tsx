import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { Tag } from "@/components/ui/tag";
import type { Dictionary } from "@/content/types";

type ExperienceProps = {
  copy: Dictionary["experience"];
};

export function Experience({ copy }: ExperienceProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border-subtle"
    >
      <Container className="py-16 md:py-24 lg:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <SectionLabel index={copy.index}>{copy.label}</SectionLabel>
            <h2
              id="experience-heading"
              className="mt-4 text-[clamp(1.85rem,4vw,3.15rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance"
            >
              {copy.title}
              <span className="block text-secondary">{copy.titleSecondary}</span>
            </h2>
          </div>
        </Reveal>

        <ol className="mt-12 divide-y divide-border-subtle border-y border-border-subtle">
          {copy.items.map((item, index) => (
            <li key={`${item.company}-${item.period}`}>
              <Reveal delay={index * 0.04}>
                <article className="grid gap-4 py-7 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)_minmax(0,1.1fr)] md:gap-8 md:py-8">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    {item.period}
                  </p>
                  <div>
                    <h3 className="text-lg tracking-tight text-foreground">
                      {item.company}
                    </h3>
                    <p className="mt-1 text-sm text-secondary">{item.role}</p>
                    {item.note ? (
                      <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-violet uppercase">
                        {item.note}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed text-secondary">
                      {item.summary}
                    </p>
                    {item.stack ? (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.stack.map((tech) => (
                          <li key={tech}>
                            <Tag>{tech}</Tag>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
