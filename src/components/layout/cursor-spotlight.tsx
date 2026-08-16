"use client";

import { useEffect, useRef } from "react";

export function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pointerFine = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const spotlight = spotlightRef.current;

    if (!spotlight) {
      return;
    }

    let frame = 0;
    let x = window.innerWidth * 0.5;
    let y = window.innerHeight * 0.35;

    const apply = () => {
      frame = 0;
      spotlight.style.setProperty("--mouse-x", `${x}px`);
      spotlight.style.setProperty("--mouse-y", `${y}px`);
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;

      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(apply);
    };

    const syncListener = () => {
      window.removeEventListener("pointermove", onMove);

      if (!pointerFine.matches || reduceMotion.matches) {
        return;
      }

      window.addEventListener("pointermove", onMove, { passive: true });
    };

    syncListener();
    pointerFine.addEventListener("change", syncListener);
    reduceMotion.addEventListener("change", syncListener);

    return () => {
      window.removeEventListener("pointermove", onMove);
      pointerFine.removeEventListener("change", syncListener);
      reduceMotion.removeEventListener("change", syncListener);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />;
}
