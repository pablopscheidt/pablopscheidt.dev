import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionLabelProps = {
  index?: string;
  children: ReactNode;
  className?: string;
};

export function SectionLabel({ index, children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] font-medium tracking-[0.22em] text-secondary uppercase",
        className,
      )}
    >
      {index ? (
        <>
          <span className="text-violet">{index}</span>
          <span className="text-border"> / </span>
        </>
      ) : null}
      {children}
    </p>
  );
}
