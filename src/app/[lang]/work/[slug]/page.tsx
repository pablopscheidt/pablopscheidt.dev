import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseFigure } from "@/components/project/case-figure";
import {
  CaseProse,
  CaseSection,
} from "@/components/project/case-section";
import { ConnectAutoFlowDiagram } from "@/components/project/diagrams/connect-auto-flow";
import { ConnectAutoStateDiagram } from "@/components/project/diagrams/connect-auto-state";
import { MagazordMigrationDiagram } from "@/components/project/diagrams/magazord-migration";
import { MaxbotFrontendDiagram } from "@/components/project/diagrams/maxbot-frontend";
import { ProjectHero } from "@/components/project/project-hero";
import { ProjectNavigation } from "@/components/project/project-navigation";
import { ProjectVisual } from "@/components/project/project-visual";
import { projectSlugs } from "@/data/projects";
import { isLocale, locales } from "@/i18n/config";
import {
  getAdjacentProjects,
  getDictionary,
  getProject,
} from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/i18n/metadata";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    projectSlugs.map((slug) => ({ lang, slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;

  if (!isLocale(lang)) {
    return {};
  }

  const project = getProject(lang, slug);

  if (!project) {
    return {};
  }

  return buildPageMetadata({
    locale: lang,
    dictionary: getDictionary(lang),
    path: `/work/${project.slug}`,
    title: project.title,
    description: project.summary,
    ogType: "article",
  });
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const project = getProject(lang, slug);

  if (!project) {
    notFound();
  }

  const dictionary = getDictionary(lang);
  const { previous, next } = getAdjacentProjects(lang, project.slug);
  const diagrams = dictionary.case.diagrams;

  return (
    <article>
      <ProjectHero locale={lang} project={project} copy={dictionary.case} />

      <div className="border-b border-border-subtle">
        <div className="mx-auto w-full max-w-container px-5 py-10 sm:px-8 lg:px-10">
          <div className="overflow-hidden border border-border-subtle">
            <div className="min-h-[280px] md:min-h-[380px]">
              <ProjectVisual kind={project.visual} />
            </div>
          </div>
        </div>
      </div>

      <CaseSection index="01" label={dictionary.case.overview}>
        <CaseProse paragraphs={project.overview} />
      </CaseSection>

      <CaseSection
        index="02"
        label={dictionary.case.context}
        title={project.headings.context}
      >
        <CaseProse paragraphs={project.context} />
      </CaseSection>

      <CaseSection
        index="03"
        label={dictionary.case.challenge}
        title={project.headings.challenge}
      >
        <CaseProse paragraphs={project.challenge} />
      </CaseSection>

      {project.slug === "connect-auto" ? (
        <CaseFigure
          label={diagrams.connectAutoFlow.label}
          caption={diagrams.connectAutoFlow.caption}
          note={diagrams.connectAutoFlow.note}
        >
          <ConnectAutoFlowDiagram steps={diagrams.connectAutoFlow.steps} />
        </CaseFigure>
      ) : null}

      <CaseSection
        index="04"
        label={dictionary.case.role}
        title={project.headings.role}
      >
        <CaseProse paragraphs={project.roleDetail} />
      </CaseSection>

      <CaseSection
        index="05"
        label={dictionary.case.work}
        title={project.headings.work}
      >
        <ul className="grid gap-8 sm:grid-cols-2">
          {project.work.map((item) => (
            <li key={item.title} className="border-t border-border-subtle pt-5">
              <h3 className="text-base tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </CaseSection>

      {project.slug === "connect-auto" ? (
        <CaseFigure
          label={diagrams.connectAutoState.label}
          caption={diagrams.connectAutoState.caption}
          note={diagrams.connectAutoState.note}
        >
          <ConnectAutoStateDiagram copy={diagrams.connectAutoState} />
        </CaseFigure>
      ) : null}

      {project.slug === "maxbot" ? (
        <CaseFigure
          label={diagrams.maxbotFrontend.label}
          caption={diagrams.maxbotFrontend.caption}
          note={diagrams.maxbotFrontend.note}
        >
          <MaxbotFrontendDiagram copy={diagrams.maxbotFrontend} />
        </CaseFigure>
      ) : null}

      {project.slug === "magazord" ? (
        <CaseFigure
          label={diagrams.magazordMigration.label}
          caption={diagrams.magazordMigration.caption}
          note={diagrams.magazordMigration.note}
        >
          <MagazordMigrationDiagram copy={diagrams.magazordMigration} />
        </CaseFigure>
      ) : null}

      <CaseSection
        index="06"
        label={dictionary.case.engineering}
        title={project.headings.engineering}
      >
        <ul className="space-y-8">
          {project.decisions.map((item) => (
            <li key={item.title}>
              <h3 className="text-base tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection index="07" label={dictionary.case.stack}>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="font-mono text-[12px] tracking-[0.08em] text-secondary"
            >
              {item}
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection
        index="08"
        label={dictionary.case.impact}
        title={project.headings.impact}
      >
        {project.metrics ? (
          <dl
            className={`grid gap-6 sm:grid-cols-3 ${
              project.outcomes.length > 0 ? "mb-8" : ""
            }`}
          >
            {project.metrics.map((metric) => (
              <div key={metric.label} className="border-t border-border-subtle pt-4">
                <dt className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  {metric.label}
                </dt>
                <dd className="mt-2 text-xl tracking-tight text-foreground">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        {project.outcomes.length > 0 ? (
          <CaseProse paragraphs={project.outcomes} />
        ) : null}
      </CaseSection>

      <CaseSection
        index="09"
        label={dictionary.case.learned}
        title={project.headings.learned}
      >
        <ul className="space-y-6">
          {project.learned.map((item) => (
            <li
              key={item.title ?? item.body}
              className="border-l-2 border-violet/40 pl-4"
            >
              {item.title ? (
                <h3 className="text-base tracking-tight text-foreground">
                  {item.title}
                </h3>
              ) : null}
              <p
                className={`text-base leading-relaxed text-secondary ${
                  item.title ? "mt-2" : ""
                }`}
              >
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <ProjectNavigation
        locale={lang}
        previous={previous}
        next={next}
        copy={dictionary.case}
      />
    </article>
  );
}
