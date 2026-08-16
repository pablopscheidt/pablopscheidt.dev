import { Container } from "@/components/layout/container";
import type { Dictionary } from "@/content/types";
import { site } from "@/lib/site";

type FooterProps = {
  copy: Dictionary["footer"];
};

export function Footer({ copy }: FooterProps) {
  const year = new Date().getFullYear();
  const socials = [
    { href: `mailto:${site.email}`, label: copy.email, external: false },
    { href: site.socials.linkedin, label: copy.linkedin, external: true },
    { href: site.socials.github, label: copy.github, external: true },
  ];

  return (
    <footer className="border-t border-border-subtle">
      <Container className="flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-sm text-foreground">{site.shortName}</p>
          <p className="text-sm text-secondary">{copy.roleLocation}</p>
          <p className="text-sm text-muted">{copy.builtWith}</p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <ul className="flex flex-wrap gap-5">
            {socials.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-sm text-secondary transition-colors hover:text-violet-light"
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {item.label}
                  {item.external ? (
                    <span className="sr-only"> {copy.external}</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            © {year}
          </p>
        </div>
      </Container>
    </footer>
  );
}
