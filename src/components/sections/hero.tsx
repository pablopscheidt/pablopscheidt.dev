import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { HeroDiagram } from "@/components/sections/hero-diagram";
import { HeroIntro } from "@/components/sections/hero-intro";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { localizedHref } from "@/i18n/path";

type HeroProps = {
  locale: Locale;
  copy: Dictionary["hero"];
};

export function Hero({ locale, copy }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border-subtle"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 15%, transparent 75%)",
        }}
      />

      <Container className="relative grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-8 lg:py-24 xl:gap-12">
        <HeroIntro>
          <SectionLabel>{copy.label}</SectionLabel>

          <h1
            id="hero-heading"
            className="mt-5 text-[clamp(1.95rem,6.6vw,5.15rem)] leading-[0.98] font-medium tracking-[-0.045em]"
          >
            <span className="block">{copy.line1}</span>
            <span className="mt-1 block text-secondary">
              {copy.line2Before}
              <span className="text-violet">{copy.highlight}</span>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
            {copy.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={localizedHref(locale, "#work")}>
              {copy.primaryCta}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Button>
            <Button href={localizedHref(locale, "#contact")} variant="ghost">
              {copy.secondaryCta}
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
            {copy.stack.map((item, index) => (
              <li key={item} className="flex items-center gap-5">
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-violet/80"
                  />
                ) : null}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </HeroIntro>

        <HeroDiagram
          kicker={copy.diagramKicker}
          footer={copy.diagramFooter}
          layers={copy.diagramLayers}
        />
      </Container>
    </section>
  );
}
