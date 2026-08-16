import type { ProjectSlug } from "@/data/projects";

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectWorkItem = {
  title: string;
  body: string;
};

export type ProjectDecision = {
  title: string;
  body: string;
};

export type ProjectNote = {
  title?: string;
  body: string;
};

export type ProjectHeadings = {
  context: string;
  challenge: string;
  role: string;
  work: string;
  engineering: string;
  impact: string;
  learned: string;
};

export type Project = {
  slug: ProjectSlug;
  name: string;
  title: string;
  subtitle: string;
  company?: string;
  role: string;
  period: string;
  kind: "side-project" | "professional";
  kindLabel: string;
  summary: string;
  contextLine: string;
  stack: string[];
  metrics?: ProjectMetric[];
  visual: ProjectSlug;
  headings: ProjectHeadings;
  overview: string[];
  context: string[];
  challenge: string[];
  roleDetail: string[];
  work: ProjectWorkItem[];
  decisions: ProjectDecision[];
  outcomes: string[];
  learned: ProjectNote[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  summary: string;
  note?: string;
  stack?: string[];
};

export type SkillGroup = {
  title: string;
  description: string;
  tags: string[];
};

export type NavItem = {
  href: string;
  label: string;
  external?: boolean;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogRole: string;
  };
  skip: string;
  header: {
    homeLabel: string;
    navLabel: string;
    mobileNavLabel: string;
    openMenu: string;
    closeMenu: string;
    letsTalk: string;
    external: string;
    nav: NavItem[];
    language: {
      groupLabel: string;
      en: string;
      pt: string;
      switchToEn: string;
      switchToPt: string;
    };
  };
  hero: {
    label: string;
    line1: string;
    line2Before: string;
    highlight: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    stack: string[];
    diagramKicker: string;
    diagramFooter: string;
    diagramLayers: { id: string; label: string }[];
  };
  work: {
    index: string;
    label: string;
    title: string;
    titleSecondary: string;
    featured: string;
    role: string;
    period: string;
    readCase: string;
    openCase: string;
  };
  experience: {
    index: string;
    label: string;
    title: string;
    titleSecondary: string;
    items: ExperienceItem[];
  };
  engineering: {
    index: string;
    label: string;
    title: string;
    areaLabel: string;
    groups: SkillGroup[];
  };
  about: {
    index: string;
    label: string;
    title: string;
    titleSecondary: string;
    paragraphs: string[];
    facts: { label: string; value: string; detail: string }[];
    interestsLabel: string;
    interests: string[];
  };
  contact: {
    index: string;
    label: string;
    title: string;
    titleSecondary: string;
    description: string;
    email: string;
    linkedin: string;
    github: string;
    external: string;
  };
  footer: {
    roleLocation: string;
    builtWith: string;
    email: string;
    linkedin: string;
    github: string;
    external: string;
  };
  notFound: {
    kicker: string;
    title: string;
    description: string;
    back: string;
  };
  case: {
    overview: string;
    context: string;
    challenge: string;
    role: string;
    work: string;
    engineering: string;
    stack: string;
    impact: string;
    learned: string;
    back: string;
    previous: string;
    next: string;
    roleLabel: string;
    periodLabel: string;
    companyLabel: string;
    typeLabel: string;
    statusLabel: string;
    navLabel: string;
    diagrams: {
      connectAutoFlow: {
        label: string;
        caption: string;
        note: string;
        steps: string[];
      };
      connectAutoState: {
        label: string;
        caption: string;
        note: string;
        server: string;
        serverTool: string;
        serverDetail: string;
        serverItems: string[];
        client: string;
        clientTool: string;
        clientDetail: string;
        clientItems: string[];
        interfaceLabel: string;
      };
      maxbotFrontend: {
        label: string;
        caption: string;
        note: string;
        title: string;
        stack: string;
        remote: string;
        remoteDetail: string;
        ui: string;
        uiDetail: string;
        apis: string;
        backend: string;
        product: string;
        productItems: string[];
        sales: string;
        salesItems: string[];
      };
      magazordMigration: {
        label: string;
        caption: string;
        note: string;
        fromTitle: string;
        fromItems: string[];
        toTitle: string;
        toItems: string[];
        bridge: string;
      };
    };
  };
  projects: Project[];
};
