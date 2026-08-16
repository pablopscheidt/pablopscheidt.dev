import type { Metadata } from "next";
import { LocaleRedirect } from "@/components/layout/locale-redirect";
import { defaultLocale } from "@/i18n/config";
import { languageAlternates } from "@/i18n/path";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `/${defaultLocale}/`,
    languages: languageAlternates(),
  },
};

export default function RootPage() {
  return <LocaleRedirect />;
}
