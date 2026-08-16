import { cn } from "@/lib/utils";

type MagazordVisualProps = {
  className?: string;
};

const stages = [
  {
    index: "01",
    title: "Legacy",
    detail: "PHP / Twig",
    note: "Template-driven UI",
    emphasis: "muted" as const,
  },
  {
    index: "02",
    title: "Modernization",
    detail: "React / Next.js / TypeScript",
    note: "Componentized product",
    emphasis: "mid" as const,
  },
  {
    index: "03",
    title: "Engineering",
    detail: "Design System / Storybook / Performance",
    note: "Shared language",
    emphasis: "strong" as const,
  },
];

export function MagazordVisual({ className }: MagazordVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden bg-[#0c0c10] p-5 sm:min-h-[360px] sm:p-8",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] tracking-[0.2em] text-secondary uppercase">
          Migration · frontend
        </p>
        <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          2022 — 2025
        </p>
      </div>

      <div className="relative mt-8 flex-1">
        <div className="absolute top-3 bottom-6 left-[11px] w-px bg-linear-to-b from-border via-violet/50 to-violet" />
        <ol>
          {stages.map((stage) => (
            <li
              key={stage.index}
              className="relative grid grid-cols-[24px_1fr] items-start gap-4 py-3.5"
            >
              <span
                className={cn(
                  "relative z-10 mt-1.5 size-2.5 rounded-full border bg-background",
                  stage.emphasis === "strong" && "border-violet bg-violet",
                  stage.emphasis === "mid" && "border-violet/70",
                  stage.emphasis === "muted" && "border-secondary",
                )}
              />
              <div
                className={cn(
                  "border-b pb-4",
                  stage.emphasis === "strong"
                    ? "border-violet/25"
                    : "border-border-subtle",
                )}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p
                    className={cn(
                      "font-mono text-[10px] tracking-[0.2em]",
                      stage.emphasis === "strong" ? "text-violet" : "text-muted",
                    )}
                  >
                    {stage.index}
                  </p>
                  <p className="hidden font-mono text-[9px] tracking-[0.12em] text-muted uppercase sm:block">
                    {stage.note}
                  </p>
                </div>
                <p
                  className={cn(
                    "mt-1 tracking-tight",
                    stage.emphasis === "muted"
                      ? "text-base text-secondary sm:text-lg"
                      : "text-lg text-foreground sm:text-xl",
                    stage.emphasis === "strong" && "font-medium",
                  )}
                >
                  {stage.title}
                </p>
                <p
                  className={cn(
                    "mt-1 text-sm",
                    stage.emphasis === "strong"
                      ? "text-secondary"
                      : "text-muted",
                  )}
                >
                  {stage.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
