import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TagProps = {
  children: ReactNode;
  className?: string;
};

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-border bg-surface px-2 py-1 font-mono text-[11px] tracking-[0.04em] text-secondary",
        className,
      )}
    >
      {children}
    </span>
  );
}
