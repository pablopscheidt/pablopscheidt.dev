import type { Dictionary } from "@/content/types";

type ConnectAutoStateDiagramProps = {
  copy: Dictionary["case"]["diagrams"]["connectAutoState"];
};

export function ConnectAutoStateDiagram({ copy }: ConnectAutoStateDiagramProps) {
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
      <div className="border border-border bg-surface/60 p-4 sm:p-5">
        <p className="font-mono text-[10px] tracking-[0.2em] text-violet uppercase">
          {copy.server}
        </p>
        <p className="mt-3 text-sm text-foreground">{copy.serverTool}</p>
        <p className="mt-1 text-xs text-muted">{copy.serverDetail}</p>
        <ul className="mt-4 space-y-1.5">
          {copy.serverItems.map((item) => (
            <li
              key={item}
              className="font-mono text-[11px] tracking-[0.06em] text-secondary"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col items-center justify-center gap-2 py-2 md:px-2">
        <span className="hidden h-px w-8 bg-border md:block" />
        <span className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase md:hidden">
          ↓
        </span>
        <span className="border border-violet/40 px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-foreground uppercase">
          {copy.interfaceLabel}
        </span>
        <span className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase md:hidden">
          ↑
        </span>
        <span className="hidden h-px w-8 bg-border md:block" />
      </div>

      <div className="border border-border bg-surface/60 p-4 sm:p-5">
        <p className="font-mono text-[10px] tracking-[0.2em] text-violet uppercase">
          {copy.client}
        </p>
        <p className="mt-3 text-sm text-foreground">{copy.clientTool}</p>
        <p className="mt-1 text-xs text-muted">{copy.clientDetail}</p>
        <ul className="mt-4 space-y-1.5">
          {copy.clientItems.map((item) => (
            <li
              key={item}
              className="font-mono text-[11px] tracking-[0.06em] text-secondary"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
