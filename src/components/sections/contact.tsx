import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import type { Dictionary } from "@/content/types";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type ContactProps = {
  copy: Dictionary["contact"];
};

export function Contact({ copy }: ContactProps) {
  const actions = [
    {
      href: `mailto:${site.email}`,
      label: copy.email,
      detail: site.email,
      external: false,
      featured: true,
    },
    {
      href: site.socials.linkedin,
      label: copy.linkedin,
      detail: "linkedin.com/in/pablopscheidt",
      external: true,
      featured: false,
    },
    {
      href: site.socials.github,
      label: copy.github,
      detail: "github.com/pablopscheidt",
      external: true,
      featured: false,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border-subtle"
    >
      <Container className="py-16 md:py-24 lg:py-28">
        <Reveal>
          <SectionLabel index={copy.index}>{copy.label}</SectionLabel>
          <h2
            id="contact-heading"
            className="mt-4 max-w-3xl text-[clamp(2rem,5.6vw,4.1rem)] leading-[0.98] font-medium tracking-[-0.045em]"
          >
            {copy.title}
            <span className="block text-secondary">{copy.titleSecondary}</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary">
            {copy.description}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-10 divide-y divide-border-subtle border-y border-border-subtle">
            {actions.map((action) => (
              <li key={action.href}>
                <a
                  href={action.href}
                  className="group flex items-center justify-between gap-4 py-5"
                  {...(action.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span>
                    <span
                      className={cn(
                        "block tracking-tight text-foreground transition-colors group-hover:text-violet-light",
                        action.featured
                          ? "text-2xl sm:text-[1.85rem]"
                          : "text-lg sm:text-xl",
                      )}
                    >
                      {action.label}
                    </span>
                    <span className="mt-1 block font-mono text-[11px] tracking-[0.08em] text-muted">
                      {action.detail}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className={cn(
                      "shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-violet-light",
                      action.featured ? "size-6" : "size-5",
                    )}
                  />
                  {action.external ? (
                    <span className="sr-only">{copy.external}</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
