import type { Project } from "@/content/types";

export const projects = [
  {
    slug: "connect-auto",
    name: "Connect Auto",
    title: "Connect Auto",
    subtitle: "Building a SaaS platform for vehicle dealerships.",
    role: "Co-founder & Full Stack Software Engineer",
    period: "2026 — Present",
    kind: "side-project",
    kindLabel: "Side project",
    summary:
      "A SaaS platform for independent dealerships — CRM, inventory, sales, and a public storefront in one product.",
    contextLine: "In development",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "React Query",
      "Zustand",
      "TanStack Table",
      "Tailwind CSS",
      "Docker",
    ],
    visual: "connect-auto",
    headings: {
      context: "The context.",
      challenge: "What made it hard.",
      role: "My role.",
      work: "What I actually built.",
      engineering: "Decisions I would still make.",
      impact: "What I can stand behind.",
      learned: "What this work taught me.",
    },
    overview: [
      "Connect Auto is a SaaS platform for garage operators and vehicle dealerships. The product brings CRM, inventory, customer service, proposals, reservations, sales, tasks, a calendar and a public dealership website into a single system.",
      "It is a side project I am building as co-founder and engineer. My work covers product flows, frontend architecture, UI, API integration, domain understanding, some backend work with NestJS, and product decisions. The platform is still in development.",
    ],
    context: [
      "Dealership operations are often spread across spreadsheets, WhatsApp conversations and disconnected systems.",
      "The product is being designed around those real workflows: how a lead arrives, how a vehicle is reserved, how a proposal is created and how a negotiation moves through the sales funnel.",
    ],
    challenge: [
      "The hard part is not drawing screens. It is translating dealership workflows into rules that remain consistent across CRM, inventory, reservations, proposals and sales.",
      "The interface also needs to deal with permissions, conversation assignment, complex forms and a Kanban whose movements depend on business rules instead of being completely free.",
    ],
    roleDetail: [
      "As co-founder and engineer, I participate in product decisions before implementing the interface.",
      "My main work is on the frontend architecture and UI, while also integrating APIs and contributing to parts of the NestJS backend when a feature crosses that boundary.",
    ],
    work: [
      {
        title: "CRM funnel",
        body: "Modeling stages, ownership and the rules that move a lead through the funnel, including a Kanban with drag-and-drop that has to respect those rules.",
      },
      {
        title: "Inventory and reservations",
        body: "Keeping vehicle availability, reservations and proposals aligned so the interface does not promise a unit the domain cannot sell.",
      },
      {
        title: "Service distribution",
        body: "Routing conversations and tasks across the team, with permissions that change what each person can see and do.",
      },
      {
        title: "Complex forms",
        body: "Proposals, vehicle data and customer records — reusable fields and validation instead of one-off screens.",
      },
      {
        title: "Frontend architecture",
        body: "Component model, table primitives and a clear split between server state and client state as the product grows.",
      },
      {
        title: "Public dealership site",
        body: "A public storefront for the inventory, fed by the same domain as the internal product.",
      },
    ],
    decisions: [
      {
        title: "Server state and client state solve different problems",
        body: "React Query handles remote data and cache while Zustand handles shared UI state such as filters, drafts and interface behavior. Keeping those responsibilities separate makes synchronization and invalidation easier to reason about.",
      },
      {
        title: "The funnel is a domain, not just a list of columns",
        body: "The Kanban represents business rules. A lead cannot always move freely if inventory, permissions or reservation state say otherwise. The columns are the interface. The rules behind them are the domain.",
      },
      {
        title: "Reuse patterns, not entire pages",
        body: "Tables, forms, validation and permissions appear across several modules. I prefer reusable primitives for those recurring patterns instead of forcing unrelated pages into the same abstraction.",
      },
    ],
    outcomes: [
      "The product is still in development. There are no production metrics to share yet.",
      "The work so far has been about getting the domain, the architecture and the core flows right before talking about scale.",
    ],
    learned: [
      {
        body: "If the funnel is unclear, the Kanban will be unclear. The domain has to be defined before the interface.",
      },
      {
        body: "Most bugs in this kind of product are state bugs. Keeping server state and client state separate makes the UI easier to change.",
      },
    ],
  },
  {
    slug: "magazord",
    name: "Magazord",
    title: "Modernizing e-commerce at scale",
    subtitle: "Migrating legacy storefronts to React, Next.js, and TypeScript.",
    company: "Magazord Digital Commerce",
    role: "Frontend Developer",
    period: "Feb 2022 — Aug 2025",
    kind: "professional",
    kindLabel: "Professional",
    summary:
      "Frontend modernization of an e-commerce platform used by more than 2,000 stores — from PHP/Twig toward React and Next.js.",
    contextLine: "2,000+ stores",
    stack: ["React", "Next.js", "TypeScript", "Storybook", "Design System"],
    metrics: [
      { value: "2,000+", label: "Stores" },
      { value: "6.7% → 9.2%", label: "Review conversion" },
      { value: "~50%", label: "Bundle reduction" },
    ],
    visual: "magazord",
    headings: {
      context: "The context.",
      challenge: "What made it hard.",
      role: "My role.",
      work: "What I actually built.",
      engineering: "Decisions I would still make.",
      impact: "Impact.",
      learned: "What this work taught me.",
    },
    overview: [
      "Magazord is a digital commerce platform used by more than 2,000 stores. I joined as a Frontend Developer and spent three and a half years on the modernization and evolution of its applications.",
      "A large part of that work was moving interfaces off PHP and Twig onto React, Next.js and TypeScript — including the Customer Area — while integrating with existing APIs and improving the quality of the frontend itself.",
    ],
    context: [
      "The platform already served a large number of stores. Parts of the frontend still lived in server-rendered PHP templates. That stack could ship pages, but it made reuse, consistency and performance harder than they needed to be.",
      "The job was not a greenfield rewrite. It was to migrate and evolve real product surfaces without breaking the experience for stores that were already live.",
    ],
    challenge: [
      "Legacy templates collect exceptions over time. Migrating them means deciding which exceptions are business rules and which ones are just leftovers.",
      "The frontend also needed a more durable shape: TypeScript, a Design System, Storybook and a component model that reduced duplication instead of copying markup from one template to the next.",
    ],
    roleDetail: [
      "I worked as a Frontend Developer on the applications that store customers actually use. That included migrating PHP/Twig views to React and Next.js, integrating APIs and contributing to the Design System.",
      "Performance was part of the same work. A migration that looks modern but ships a heavier bundle is not a modernization.",
    ],
    work: [
      {
        title: "Legacy migration",
        body: "Rebuilding PHP/Twig interfaces in React and Next.js, in TypeScript, without treating the old templates as a visual spec to copy blindly.",
      },
      {
        title: "Customer Area",
        body: "Developing and evolving the Customer Area — a dense, logged-in product surface — on the new stack.",
      },
      {
        title: "Design System",
        body: "Shared components and Storybook, so common UI stopped being reimplemented in every template.",
      },
      {
        title: "API integration",
        body: "Connecting the new frontend to existing APIs and handling loading, error and empty states explicitly.",
      },
      {
        title: "Performance",
        body: "Reducing JavaScript sent to the browser. Bundle size on the surfaces I worked on dropped by about half.",
      },
    ],
    decisions: [
      {
        title: "Migrate in product slices, not as a big-bang rewrite",
        body: "Stores were already live. Replacing a surface only when the new one could carry the same rules — and then removing the old template — kept the risk contained.",
      },
      {
        title: "A Design System is cheaper than another copy of the same component",
        body: "The legacy UI repeated the same markup across templates. Shared components and Storybook made the new frontend slower to start and faster to change.",
      },
      {
        title: "Performance is a product requirement",
        body: "Moving to React is not automatically faster. The ~50% bundle reduction came from being careful about what the client actually needed to download.",
      },
    ],
    outcomes: [],
    learned: [
      {
        body: "I had to read the legacy templates to understand the business rules before replacing them.",
      },
      {
        body: "A Design System helps when several surfaces share the same UI language — and only if those components are actually reused.",
      },
    ],
  },
  {
    slug: "maxbot",
    name: "Maxbot V5",
    title: "Rebuilding a SaaS platform with Next.js",
    subtitle: "New Product and Sales capabilities on top of a legacy rebuild.",
    company: "Maxbot",
    role: "Full Stack Developer · Frontend Focus",
    period: "Aug 2025 — Present",
    kind: "professional",
    kindLabel: "Professional",
    summary:
      "Rebuilding Maxbot V5 in Next.js — replacing legacy screens and shipping new Product and Sales flows that did not exist before.",
    contextLine: "Product & Sales",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "React Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
      "shadcn/ui",
      "REST APIs",
      "WebSocket",
    ],
    visual: "maxbot",
    headings: {
      context: "Working between legacy and new.",
      challenge: "What made it hard.",
      role: "My role.",
      work: "What I actually built.",
      engineering: "Decisions I would still make.",
      impact: "What changed.",
      learned: "What this work taught me.",
    },
    overview: [
      "I work on Maxbot V5, the Next.js rebuild of an existing multichannel customer service SaaS platform.",
      "A large part of my work involves rebuilding interfaces that already existed in the legacy system while improving their structure and maintainability.",
      "I also work on new Product and Sales capabilities that were not available in the previous version, including product management, sales registration, quotes, payment settlement and product and media import flows.",
    ],
    context: [
      "V5 is being built on a modern frontend stack while the existing product and backend continue to evolve.",
      "That puts the work between two realities: preserving business rules and workflows users already depend on while also introducing new Product and Sales capabilities that did not exist before.",
    ],
    challenge: [
      "Rebuilding a screen is easy to underestimate. The layout is usually the smallest part.",
      "The real work is understanding existing rules, integrating with the API, handling states and validation, and rebuilding the interface in a component structure that can also support new Product and Sales flows.",
    ],
    roleDetail: [
      "My main responsibility is the frontend: implementing interfaces, structuring reusable components, managing client and server state, and integrating the application with REST APIs and WebSocket.",
      "I work closely with the backend developer when defining contracts, adjusting flows and connecting new features to the API.",
    ],
    work: [
      {
        title: "Product module",
        body: "Product registration and listing, including forms and flows connected to product and media imports.",
      },
      {
        title: "Sales module",
        body: "Sales registration and management, quotes and payment settlement — flows that were not available in the previous version.",
      },
      {
        title: "Imports",
        body: "Product and media import flows, including validation, feedback and error states for bulk operations.",
      },
      {
        title: "Data-heavy UI",
        body: "Reusable tables, filters, pagination, forms and upload patterns shared across Product and Sales.",
      },
      {
        title: "Shared application foundations",
        body: "Authentication, internationalization, notifications and reusable components shared across modules instead of being implemented independently on every screen.",
      },
      {
        title: "API integration",
        body: "Integrating REST APIs and WebSocket features while working closely with backend development, especially when new flows require adjustments on both sides.",
      },
    ],
    decisions: [
      {
        title: "Preserve the rule, improve the implementation",
        body: "When a legacy flow already represents a valid business rule, the goal is not to redesign the domain. I keep the rule and improve how the new interface represents and implements it.",
      },
      {
        title: "Reuse patterns, not entire pages",
        body: "Product and Sales share tables, forms, validation and upload behaviors. Creating reusable primitives for those patterns makes new screens faster to build without forcing unrelated pages into the same abstraction.",
      },
      {
        title: "Server state and UI state solve different problems",
        body: "React Query handles remote data and cache. Zustand is used for UI state that needs to be shared. Keeping those responsibilities separate makes synchronization and cache invalidation easier to reason about.",
      },
    ],
    outcomes: [
      "V5 is still in development, so I do not attach performance or adoption metrics to this work yet.",
      "The concrete result so far is a new Product and Sales surface built in Next.js, including product management, sales, quotes, payment settlement and import flows that were not available in the previous version.",
    ],
    learned: [
      {
        title: "Understanding the domain comes before improving the interface",
        body: "Rebuilding an existing product forces you to understand the domain before improving the interface. A cleaner UI means little if important business rules are lost during the migration.",
      },
      {
        title: "Shared patterns matter more as a product grows",
        body: "When Product and Sales share tables, forms, validation and import behaviors, reusable primitives make the application easier to evolve.",
      },
    ],
  },
] satisfies Project[];
