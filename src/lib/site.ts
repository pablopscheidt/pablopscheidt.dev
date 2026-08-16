export const site = {
  name: "Pablo Boing Pscheidt",
  shortName: "Pablo Pscheidt",
  brand: "Pablo",
  role: "Full Stack Software Engineer",
  location: "Brazil",
  title: "Pablo Boing Pscheidt — Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer with strong Frontend expertise, building SaaS and web products with React, Next.js, TypeScript, Node.js and PostgreSQL.",
  url: "https://pablopscheidt.dev",
  email: "pablobngpscheidt@gmail.com",
  locale: "en_US",
  socials: {
    linkedin: "https://www.linkedin.com/in/pablopscheidt/",
    github: "https://github.com/pablopscheidt",
  },
} as const;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: site.email,
  jobTitle: site.role,
  description: site.description,
  nationality: "Brazilian",
  address: {
    "@type": "PostalAddress",
    addressCountry: "BR",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "UNIDAVI",
  },
  knowsLanguage: ["Portuguese", "English"],
  sameAs: [site.socials.linkedin, site.socials.github],
} as const;
