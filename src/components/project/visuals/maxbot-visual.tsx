import { cn } from "@/lib/utils";

type MaxbotVisualProps = {
  className?: string;
};

const products = [
  ["SKU", "Name", "Status"],
  ["P-104", "Catalog item", "Active"],
  ["P-118", "Media import", "Queued"],
  ["P-122", "Bulk upload", "Review"],
  ["P-131", "New product", "Draft"],
];

const flow = [
  { label: "Product", state: "done" },
  { label: "Quote", state: "active" },
  { label: "Sale", state: "next" },
  { label: "Payment", state: "next" },
];

export function MaxbotVisual({ className }: MaxbotVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative grid h-full min-h-[320px] overflow-hidden bg-[#0c0c10] sm:min-h-[360px] md:grid-cols-2 lg:grid-cols-[1.05fr_0.9fr_0.85fr]",
        className,
      )}
    >
      <div className="flex min-h-0 flex-col border-b border-border p-4 sm:p-5 md:border-r lg:border-b-0">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-mono text-[10px] tracking-[0.2em] text-secondary uppercase">
            Product
          </p>
          <span className="font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
            Import · media
          </span>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden border border-border">
          {products.map((row, rowIndex) => (
            <div
              key={row.join("-")}
              className={cn(
                "grid grid-cols-[0.7fr_1.2fr_0.7fr] gap-2 px-3 py-2.5 text-[11px]",
                rowIndex === 0
                  ? "border-b border-border font-mono tracking-[0.14em] text-muted uppercase"
                  : "border-b border-border-subtle text-secondary",
                rowIndex === 2 && "bg-violet/10 text-foreground",
              )}
            >
              {row.map((cell) => (
                <span key={cell} className="truncate">
                  {cell}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between border-b border-border p-4 sm:p-5 lg:border-r lg:border-b-0">
        <p className="font-mono text-[10px] tracking-[0.2em] text-secondary uppercase">
          Quote · Sale
        </p>
        <ol className="relative mt-5">
          <div className="absolute top-2 bottom-2 left-[7px] w-px bg-border" />
          {flow.map((step) => (
            <li key={step.label} className="relative flex items-center gap-4 py-2.5">
              <span
                className={cn(
                  "relative z-10 size-4 rounded-full border bg-background",
                  step.state === "done" && "border-violet/60 bg-violet/30",
                  step.state === "active" && "flow-node-active border-violet bg-violet",
                  step.state === "next" && "border-border",
                )}
              />
              <span
                className={cn(
                  "text-sm tracking-tight",
                  step.state === "active" ? "text-foreground" : "text-secondary",
                )}
              >
                {step.label}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
          Sales registration
        </p>
      </div>

      <div className="hidden flex-col justify-between p-4 md:col-span-2 md:flex md:p-5 lg:col-span-1">
        <p className="font-mono text-[10px] tracking-[0.2em] text-secondary uppercase">
          Payment
        </p>
        <div className="mt-5 space-y-3">
          {["Customer", "Quote total", "Settlement"].map((field, index) => (
            <div key={field}>
              <p className="mb-1.5 font-mono text-[9px] tracking-[0.16em] text-muted uppercase">
                {field}
              </p>
              <div
                className={cn(
                  "h-8 border bg-background/80",
                  index === 2 ? "border-violet/45" : "border-border",
                )}
              />
            </div>
          ))}
        </div>
        <div className="mt-5 flex h-8 w-28 items-center justify-center border border-violet/50 bg-violet/10 font-mono text-[9px] tracking-[0.14em] text-secondary uppercase">
          Confirm
        </div>
      </div>
    </div>
  );
}
