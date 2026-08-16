"use client";

import { motion, useReducedMotion } from "motion/react";

type HeroDiagramProps = {
  kicker: string;
  footer: string;
  layers: { id: string; label: string }[];
};

export function HeroDiagram({ kicker, footer, layers }: HeroDiagramProps) {
  const reduceMotion = useReducedMotion();

  return (
    <aside
      aria-hidden="true"
      className="relative mx-auto hidden w-full max-w-sm lg:block"
    >
      <div className="mb-6 flex items-center justify-between pr-2">
        <p className="font-mono text-[10px] tracking-[0.22em] text-muted uppercase">
          {kicker}
        </p>
        <span className="size-1.5 rounded-full bg-violet" />
      </div>

      <div className="relative pl-1">
        <motion.div
          className="absolute top-3 bottom-3 left-[11px] w-px origin-top bg-linear-to-b from-violet/70 via-border to-violet/40"
          initial={reduceMotion ? false : { scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />

        <ol>
          {layers.map((layer, index) => (
            <motion.li
              key={layer.id}
              className="relative flex items-center gap-5 py-3.5"
              initial={reduceMotion ? false : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.32 + index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span
                className={`relative z-10 size-[22px] rounded-full border bg-background ${
                  index === 2 ? "border-violet" : "border-border"
                }`}
              >
                <span
                  className={`absolute inset-[6px] rounded-full ${
                    index === 2 ? "bg-violet" : "bg-secondary/45"
                  }`}
                />
              </span>
              <div className="flex min-w-0 flex-1 items-baseline justify-between gap-4">
                <span
                  className={`text-sm tracking-tight ${
                    index === 2 ? "text-foreground" : "text-secondary"
                  }`}
                >
                  {layer.label}
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-muted">
                  {layer.id}
                </span>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>

      <p className="mt-6 max-w-[26ch] font-mono text-[10px] leading-5 tracking-[0.12em] text-muted uppercase">
        {footer}
      </p>
    </aside>
  );
}
