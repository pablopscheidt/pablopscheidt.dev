import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { Tag } from "@/components/ui/tag";
import type { Dictionary } from "@/content/types";

type AboutProps = {
  copy: Dictionary["about"];
};

export function About({ copy }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border-subtle"
    >
      <Container className="py-14 md:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
          <Reveal>
            <SectionLabel index={copy.index}>{copy.label}</SectionLabel>
            <h2
              id="about-heading"
              className="mt-4 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance"
            >
              {copy.title}
              <span className="block text-secondary">{copy.titleSecondary}</span>
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-secondary">
              {copy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="space-y-7 border-t border-border-subtle pt-8 lg:border-t-0 lg:pt-12">
              {copy.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-foreground">
                    {fact.value}
                    <span className="mt-1 block text-secondary">{fact.detail}</span>
                  </dd>
                </div>
              ))}
              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                  {copy.interestsLabel}
                </dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {copy.interests.map((item) => (
                      <li key={item}>
                        <Tag>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
