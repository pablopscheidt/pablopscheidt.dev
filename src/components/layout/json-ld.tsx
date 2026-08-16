import type { Dictionary } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";

type JsonLdProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function JsonLd({ locale, dictionary }: JsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: `${site.url}/${locale}`,
    email: site.email,
    jobTitle: dictionary.meta.ogRole,
    description: dictionary.meta.description,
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
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
