import Link from "next/link";
import { Container } from "@/components/layout/container";
import type { Dictionary } from "@/content/types";

type NotFoundViewProps = {
  copy: Dictionary["notFound"];
  homeHref: string;
};

export function NotFoundView({ copy, homeHref }: NotFoundViewProps) {
  return (
    <Container className="flex min-h-[70svh] flex-col justify-center py-24">
      <p className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase">
        <span className="text-violet">404</span>
        <span className="text-border"> / </span>
        {copy.kicker}
      </p>
      <h1 className="mt-4 max-w-xl text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.04em]">
        {copy.title}
      </h1>
      <p className="mt-5 max-w-md text-secondary">{copy.description}</p>
      <Link
        href={homeHref}
        className="mt-10 inline-flex w-fit min-h-11 items-center text-sm text-foreground transition-colors hover:text-violet-light"
      >
        {copy.back}
      </Link>
    </Container>
  );
}
