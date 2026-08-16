export const locales = ["en", "pt"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeCookie = "portfolio-locale";

export const htmlLang: Record<Locale, string> = {
  en: "en",
  pt: "pt-BR",
};

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  pt: "pt_BR",
};

export const hreflang: Record<Locale, string> = {
  en: "en-US",
  pt: "pt-BR",
};

export const resumeByLocale: Record<Locale, string> = {
  en: "/resume.pdf",
  pt: "/resume.pdf",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
