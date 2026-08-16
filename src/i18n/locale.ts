import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

export function detectLocaleFromAcceptLanguage(
  header: string | null,
): Locale {
  if (!header) {
    return defaultLocale;
  }

  const candidates = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const qualityParam = params.find((param) => param.trim().startsWith("q="));
      const quality = qualityParam ? Number(qualityParam.split("=")[1]) : 1;

      return {
        tag: tag.trim().toLowerCase(),
        quality: Number.isFinite(quality) ? quality : 0,
      };
    })
    .sort((left, right) => right.quality - left.quality);

  for (const { tag } of candidates) {
    if (tag.startsWith("pt")) {
      return "pt";
    }

    if (tag.startsWith("en")) {
      return "en";
    }
  }

  return defaultLocale;
}

export function resolvePreferredLocale(
  cookieValue: string | undefined,
  acceptLanguage: string | null,
): Locale {
  if (cookieValue && isLocale(cookieValue)) {
    return cookieValue;
  }

  return detectLocaleFromAcceptLanguage(acceptLanguage);
}
