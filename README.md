# Pablo Pscheidt — Portfolio

Personal site of [Pablo Boing Pscheidt](https://pablopscheidt.dev), Full Stack Software Engineer with strong Frontend expertise.

The site is a dark, editorial portfolio: selected work, experience, and case studies. It is not a résumé pasted onto a template.

## Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Motion (targeted animation only)
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Purpose              |
| --------------- | -------------------- |
| `npm run dev`   | Development server   |
| `npm run build` | Production build     |
| `npm run start` | Serve the production build |
| `npm run lint`  | ESLint               |

## Architecture

Content lives in `src/data`. Presentation lives in `src/components`. Routes live in `src/app`.

```text
src/
  app/            routes, metadata, sitemap, robots, Open Graph
  components/     layout, sections, project UI, primitives
  data/           projects, experience, skills, nav
  lib/            site config, metadata, class helper
```

Case studies are static pages generated from `src/data/projects.ts`:

- `/work/connect-auto`
- `/work/magazord`
- `/work/maxbot`

`src/data/notes.ts` is ready for a future `/notes` section. It stays unpublished until there is a real article.

## Resume

The header Resume link opens [`/resume.pdf`](/resume.pdf), served from `public/resume.pdf`.

## Decisions

- Server Components by default. Client Components only for the header, hero entrance, and viewport reveals.
- Project visuals are abstract React compositions, not fake screenshots. Swap them for real captures later.
- No component library, no smooth-scroll library, no extra animation runtime. Native scroll, CSS hover, Motion where motion is the point.
- Copy stays in English in the data layer so a Portuguese version can be added later without rewriting the UI.

## Deploy

The app is a standard Next.js site. [Vercel](https://vercel.com) is the straightforward path; any Node host that runs `npm run build` and `npm run start` also works.

Set the production domain to `https://pablopscheidt.dev` — that URL is used for canonical links, sitemap, and Open Graph.
