import type { Dictionary } from "@/content/types";

type MagazordMigrationDiagramProps = {
  copy: Dictionary["case"]["diagrams"]["magazordMigration"];
};

export function MagazordMigrationDiagram({
  copy,
}: MagazordMigrationDiagramProps) {
  return (
    <div className="grid gap-3">
      <div className="border border-border bg-surface/40 p-4 sm:p-5">
        <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
          {copy.fromTitle}
        </p>
        <ul className="mt-3 space-y-1.5">
          {copy.fromItems.map((item) => (
            <li key={item} className="text-sm text-secondary">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-3 px-1">
        <span className="h-px flex-1 bg-border" />
        <p className="font-mono text-[10px] tracking-[0.14em] text-violet uppercase">
          {copy.bridge}
        </p>
        <span className="h-px flex-1 bg-border" />
      </div>

      <div className="border border-violet/30 bg-surface/60 p-4 sm:p-5">
        <p className="font-mono text-[10px] tracking-[0.2em] text-violet uppercase">
          {copy.toTitle}
        </p>
        <ul className="mt-3 space-y-1.5">
          {copy.toItems.map((item) => (
            <li key={item} className="text-sm text-foreground">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
