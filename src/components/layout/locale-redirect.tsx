"use client";

import { useEffect } from "react";
import { defaultLocale, localeCookie } from "@/i18n/config";
import { resolvePreferredLocale } from "@/i18n/locale";

function readCookie(name: string): string | undefined {
  const prefix = `${name}=`;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(prefix));

  return match ? decodeURIComponent(match.slice(prefix.length)) : undefined;
}

export function LocaleRedirect() {
  useEffect(() => {
    const languages = navigator.languages?.join(",") || navigator.language || null;
    const locale = resolvePreferredLocale(readCookie(localeCookie), languages);
    const nextPath = `/${locale}/${window.location.search}${window.location.hash}`;
    window.location.replace(nextPath);
  }, []);

  return (
    <div className="flex min-h-[100svh] items-center justify-center">
      <noscript>
        <a
          href={`/${defaultLocale}/`}
          className="text-sm text-secondary transition-colors hover:text-violet-light"
        >
          Continue
        </a>
      </noscript>
    </div>
  );
}
