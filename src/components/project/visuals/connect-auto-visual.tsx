import { cn } from "@/lib/utils";

type ConnectAutoVisualProps = {
  className?: string;
};

type BoardCard = {
  title: string;
  meta: string;
  owner: string;
  tone?: "default" | "accent" | "muted";
  tall?: boolean;
};

const columns: { label: string; count: string; cards: BoardCard[] }[] = [
  {
    label: "Intake",
    count: "04",
    cards: [
      { title: "Walk-in inquiry", meta: "New · today", owner: "AM", tone: "accent" },
      { title: "Return visit", meta: "Warm", owner: "LP", tall: true },
      { title: "Referral", meta: "Unassigned", owner: "—" },
    ],
  },
  {
    label: "Qualified",
    count: "03",
    cards: [
      { title: "Sedan · 2019", meta: "Test drive", owner: "MR" },
      { title: "Pickup inquiry", meta: "Docs pending", owner: "AN", tall: true },
    ],
  },
  {
    label: "Proposal",
    count: "02",
    cards: [
      { title: "Offer in review", meta: "Awaiting reply", owner: "AM", tone: "accent" },
      { title: "Trade evaluation", meta: "Hold", owner: "LP" },
    ],
  },
  {
    label: "Sale",
    count: "01",
    cards: [
      { title: "Reserved unit", meta: "Closing", owner: "MR", tall: true },
    ],
  },
];

export function ConnectAutoVisual({ className }: ConnectAutoVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative h-full min-h-[320px] overflow-hidden bg-[#0c0c10] p-3 sm:min-h-[360px] sm:p-5",
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between sm:mb-4">
        <p className="font-mono text-[10px] tracking-[0.2em] text-secondary uppercase">
          Pipeline · CRM
        </p>
        <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          <span className="size-1.5 rounded-full bg-violet" />
          10 open
        </span>
      </div>

      <div className="relative grid h-[calc(100%-1.75rem)] grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
        {columns.map((column, columnIndex) => (
          <div
            key={column.label}
            className={cn(
              "relative flex min-h-0 flex-col gap-2 border border-border bg-surface/90 p-2",
              columnIndex > 1 && "hidden md:flex",
            )}
          >
            <div className="flex items-center justify-between px-0.5">
              <span className="font-mono text-[10px] tracking-[0.16em] text-secondary uppercase">
                {column.label}
              </span>
              <span className="font-mono text-[10px] text-muted">{column.count}</span>
            </div>
            {column.cards.map((card) => (
              <div
                key={card.title}
                className={cn(
                  "border bg-[#0e0e13] p-2.5 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.9)]",
                  card.tone === "accent" ? "border-violet/35" : "border-border",
                  card.tall ? "pb-5" : "pb-2.5",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[11px] leading-4 text-foreground">{card.title}</p>
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-border font-mono text-[8px] text-muted">
                    {card.owner}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-[9px] tracking-[0.08em] text-muted uppercase">
                  {card.meta}
                </p>
                {card.tall ? (
                  <div className="mt-2 space-y-1">
                    <span className="block h-px w-4/5 bg-border" />
                    <span className="block h-px w-1/3 bg-border-subtle" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ))}

        <div className="kanban-lift pointer-events-none absolute top-[42%] left-[42%] z-10 hidden w-[148px] border border-violet/50 bg-[#12121a] p-2.5 shadow-[0_18px_40px_-24px_rgba(139,92,246,0.55)] sm:block lg:left-[46%] lg:w-[160px]">
          <span className="mb-2 block h-0.5 w-8 bg-violet" />
          <p className="text-[11px] text-foreground">Qualified lead</p>
          <p className="mt-1 font-mono text-[9px] tracking-[0.1em] text-secondary uppercase">
            Moving · proposal
          </p>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-mono text-[9px] text-muted">AN</span>
            <span className="size-1.5 rounded-full bg-violet" />
          </div>
        </div>
      </div>
    </div>
  );
}
