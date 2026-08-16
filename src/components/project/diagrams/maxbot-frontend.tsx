import type { Dictionary } from "@/content/types";

type MaxbotFrontendDiagramProps = {
  copy: Dictionary["case"]["diagrams"]["maxbotFrontend"];
};

export function MaxbotFrontendDiagram({ copy }: MaxbotFrontendDiagramProps) {
  return (
    <div className="border border-border">
      <div className="border-b border-border-subtle px-4 py-4 sm:px-5">
        <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
          {copy.title}
        </p>
        <p className="mt-2 text-sm text-foreground">{copy.stack}</p>
      </div>

      <div className="grid border-b border-border-subtle sm:grid-cols-2">
        <div className="border-b border-border-subtle px-4 py-4 sm:border-r sm:border-b-0 sm:px-5">
          <p className="text-sm text-foreground">{copy.remote}</p>
          <p className="mt-1 font-mono text-[11px] text-muted">
            {copy.remoteDetail}
          </p>
        </div>
        <div className="px-4 py-4 sm:px-5">
          <p className="text-sm text-foreground">{copy.ui}</p>
          <p className="mt-1 font-mono text-[11px] text-muted">{copy.uiDetail}</p>
        </div>
      </div>

      <div className="flex flex-col gap-1 border-b border-border-subtle px-4 py-4 sm:px-5">
        <p className="font-mono text-[10px] tracking-[0.16em] text-violet uppercase">
          {copy.apis}
        </p>
        <p className="text-sm text-secondary">{copy.backend}</p>
      </div>

      <div className="grid sm:grid-cols-2">
        <div className="border-b border-border-subtle px-4 py-4 sm:border-r sm:border-b-0 sm:px-5">
          <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
            {copy.product}
          </p>
          <ul className="mt-3 space-y-1.5">
            {copy.productItems.map((item) => (
              <li key={item} className="text-sm text-secondary">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="px-4 py-4 sm:px-5">
          <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
            {copy.sales}
          </p>
          <ul className="mt-3 space-y-1.5">
            {copy.salesItems.map((item) => (
              <li key={item} className="text-sm text-secondary">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
