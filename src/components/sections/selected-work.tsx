import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/project/project-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import type { Dictionary, Project } from "@/content/types";
import type { Locale } from "@/i18n/config";

type SelectedWorkProps = {
  locale: Locale;
  copy: Dictionary["work"];
  projects: Project[];
};

export function SelectedWork({ locale, copy, projects }: SelectedWorkProps) {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24">
      <Container className="pt-16 md:pt-24 lg:pt-28">
        <Reveal>
          <div className="max-w-2xl">
            <SectionLabel index={copy.index}>{copy.label}</SectionLabel>
            <h2
              id="work-heading"
              className="mt-4 text-[clamp(1.85rem,4vw,3.15rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance"
            >
              {copy.title}
              <span className="block text-secondary">{copy.titleSecondary}</span>
            </h2>
          </div>
        </Reveal>

        <div>
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04}>
              <ProjectCard
                locale={locale}
                project={project}
                index={index}
                labels={copy}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
