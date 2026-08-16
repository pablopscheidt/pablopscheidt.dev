"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/content/types";
import { localeCookie, type Locale } from "@/i18n/config";
import { swapLocalePath } from "@/i18n/path";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  locale: Locale;
  copy: Dictionary["header"]["language"];
  className?: string;
};

function persistLocale(nextLocale: Locale) {
  document.cookie = `${localeCookie}=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export function LanguageSwitcher({
  locale,
  copy,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;

  return (
    <nav aria-label={copy.groupLabel} className={cn("flex items-center gap-2", className)}>
      <LocaleLink
        current={locale}
        target="en"
        pathname={pathname}
        label={copy.en}
        ariaLabel={copy.switchToEn}
        htmlLang="en"
      />
      <span aria-hidden="true" className="font-mono text-[11px] tracking-[0.18em] text-muted">
        /
      </span>
      <LocaleLink
        current={locale}
        target="pt"
        pathname={pathname}
        label={copy.pt}
        ariaLabel={copy.switchToPt}
        htmlLang="pt-BR"
      />
    </nav>
  );
}

function LocaleLink({
  current,
  target,
  pathname,
  label,
  ariaLabel,
  htmlLang,
}: {
  current: Locale;
  target: Locale;
  pathname: string;
  label: string;
  ariaLabel: string;
  htmlLang: string;
}) {
  const active = current === target;

  return (
    <Link
      href={swapLocalePath(pathname, target)}
      hrefLang={htmlLang}
      lang={htmlLang}
      aria-label={ariaLabel}
      aria-current={active ? "true" : undefined}
      onClick={() => persistLocale(target)}
      data-locale-switch=""
      className={cn(
        "inline-flex min-h-11 items-center font-mono text-[11px] tracking-[0.18em] uppercase transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet",
        active
          ? "text-foreground"
          : "text-muted hover:text-violet-light",
      )}
    >
      {label}
    </Link>
  );
}
