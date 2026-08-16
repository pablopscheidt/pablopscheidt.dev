import {
  defaultLocale,
  isLocale,
  type Locale,
  locales,
} from "@/i18n/config";
import { site } from "@/lib/site";

export function withTrailingSlash(path: string): string {
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("mailto:") ||
    path.startsWith("tel:") ||
    path.endsWith(".pdf")
  ) {
    return path;
  }

  const hashIndex = path.indexOf("#");
  const queryIndex = path.indexOf("?");
  const splitIndex = [hashIndex, queryIndex].filter((index) => index >= 0);
  const cut = splitIndex.length > 0 ? Math.min(...splitIndex) : -1;
  const base = cut >= 0 ? path.slice(0, cut) : path;
  const rest = cut >= 0 ? path.slice(cut) : "";
  const slashed = base.endsWith("/") ? base : `${base}/`;

  return `${slashed}${rest}`;
}

export function localizedHref(locale: Locale, href: string): string {
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.endsWith(".pdf")
  ) {
    return href;
  }

  if (href.startsWith("/#")) {
    return withTrailingSlash(`/${locale}/${href.slice(1)}`);
  }

  if (href.startsWith("#")) {
    return `/${locale}/${href}`;
  }

  if (href === "/") {
    return `/${locale}/`;
  }

  const path = `/${locale}${href.startsWith("/") ? href : `/${href}`}`;
  return withTrailingSlash(path);
}

export function swapLocalePath(pathname: string, nextLocale: Locale): string {
  const segments = pathname.split("/");
  const current = segments[1];

  if (current && isLocale(current)) {
    segments[1] = nextLocale;
    const nextPath = segments.join("/");
    return withTrailingSlash(nextPath === "" ? `/${nextLocale}` : nextPath);
  }

  if (pathname === "/") {
    return `/${nextLocale}/`;
  }

  return withTrailingSlash(`/${nextLocale}${pathname}`);
}

export function localizedPath(locale: Locale, path = ""): string {
  const suffix =
    path === "" || path === "/"
      ? ""
      : path.startsWith("/")
        ? path
        : `/${path}`;

  return withTrailingSlash(`/${locale}${suffix}`);
}

export function languageAlternates(path = ""): Record<string, string> {
  const suffix =
    path === "" || path === "/"
      ? ""
      : path.startsWith("/")
        ? path
        : `/${path}`;

  return {
    "en-US": withTrailingSlash(`/en${suffix}`),
    "pt-BR": withTrailingSlash(`/pt${suffix}`),
    "x-default": withTrailingSlash(`/${defaultLocale}${suffix}`),
  };
}

export function languageAlternateUrls(path = ""): Record<string, string> {
  return Object.fromEntries(
    Object.entries(languageAlternates(path)).map(([key, value]) => [
      key,
      `${site.url}${value}`,
    ]),
  );
}

export function absoluteUrl(locale: Locale, path = ""): string {
  return `${site.url}${localizedPath(locale, path)}`;
}

export function localeHomeParams(): { lang: Locale }[] {
  return locales.map((lang) => ({ lang }));
}
