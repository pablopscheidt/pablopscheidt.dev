import { LocalizedNotFound } from "@/components/layout/localized-not-found";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function LocaleNotFound() {
  return <LocalizedNotFound />;
}
