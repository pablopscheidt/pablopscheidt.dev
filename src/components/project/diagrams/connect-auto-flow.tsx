type ConnectAutoFlowDiagramProps = {
  steps: string[];
};

export function ConnectAutoFlowDiagram({ steps }: ConnectAutoFlowDiagramProps) {
  return (
    <ol className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step} className="bg-background p-3 sm:p-4">
          <span className="flex items-center gap-2">
            <span
              className={`size-1.5 rounded-full ${
                index === 0 || index === steps.length - 1
                  ? "bg-violet"
                  : "bg-border"
              }`}
            />
            <span className="font-mono text-[10px] tracking-[0.16em] text-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
          </span>
          <span className="mt-2 block text-sm tracking-tight text-foreground">
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
