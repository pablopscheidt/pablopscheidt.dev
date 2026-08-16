"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { localizedHref } from "@/i18n/path";
import { cn } from "@/lib/utils";

type HeaderProps = {
  locale: Locale;
  copy: Dictionary["header"];
};

export function Header({ locale, copy }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const homeHref = localizedHref(locale, "/");
  const contactHref = localizedHref(locale, "#contact");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const panel = document.getElementById(menuId);
    panel?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusable = [
        toggleRef.current,
        ...(panel?.querySelectorAll<HTMLElement>("a[href]") ?? []),
      ].filter((element): element is HTMLElement => Boolean(element));

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [open, menuId]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-(--header-height) transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-border-subtle bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-container items-center justify-between gap-4 px-5 sm:px-8 lg:gap-6 lg:px-10">
        <Link
          href={homeHref}
          className="shrink-0 font-medium tracking-tight text-foreground"
          aria-label={copy.homeLabel}
        >
          Pablo<span className="text-violet">.</span>
        </Link>

        <nav aria-label={copy.navLabel} className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-8">
            {copy.nav.map((item) => (
              <li key={item.href}>
                {item.external ? (
                  <a
                    href={item.href}
                    className="text-sm text-secondary transition-colors hover:text-foreground"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label}
                    <span className="sr-only"> {copy.external}</span>
                  </a>
                ) : (
                  <Link
                    href={localizedHref(locale, item.href)}
                    className="text-sm text-secondary transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4 lg:gap-6">
          <LanguageSwitcher
            locale={locale}
            copy={copy.language}
            className="hidden md:flex"
          />

          <Link
            href={contactHref}
            className="group hidden min-h-11 items-center gap-1 text-sm text-secondary transition-colors hover:text-violet-light lg:inline-flex"
          >
            {copy.letsTalk}
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center text-foreground md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
            <span className="sr-only">
              {open ? copy.closeMenu : copy.openMenu}
            </span>
          </button>
        </div>
      </div>

      <div
        id={menuId}
        hidden={!open}
        className="fixed inset-0 top-(--header-height) z-40 bg-background md:hidden"
        role="dialog"
        aria-modal="true"
        aria-label={copy.mobileNavLabel}
      >
        <nav className="flex h-full flex-col px-5 pt-10" aria-label={copy.mobileNavLabel}>
          <ul className="flex flex-col gap-2">
            {copy.nav.map((item) => (
              <li key={item.href}>
                {item.external ? (
                  <a
                    href={item.href}
                    className="flex min-h-14 items-center border-b border-border-subtle text-2xl tracking-tight text-foreground"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                    <span className="sr-only"> {copy.external}</span>
                  </a>
                ) : (
                  <Link
                    href={localizedHref(locale, item.href)}
                    className="flex min-h-14 items-center border-b border-border-subtle text-2xl tracking-tight text-foreground"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link
                href={contactHref}
                className="flex min-h-14 items-center gap-2 border-b border-border-subtle text-2xl tracking-tight text-violet-light"
                onClick={() => setOpen(false)}
              >
                {copy.letsTalk}
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </Link>
            </li>
          </ul>

          <div className="mt-10">
            <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
              {copy.language.groupLabel}
            </p>
            <LanguageSwitcher
              locale={locale}
              copy={copy.language}
              className="mt-4"
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
