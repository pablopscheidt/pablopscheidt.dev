"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE =
  "a, button, [role='button'], summary, label, [data-cursor]";
const TEXT_INPUT = "input, textarea, select, [contenteditable='true']";
const PROJECT =
  "[data-cursor='project'], a[href*='/work/']:not([data-locale-switch])";

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pointerFine = window.matchMedia("(pointer: fine)");
    const hoverHover = window.matchMedia("(hover: hover)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!root || !dot || !ring) {
      return;
    }

    let frame = 0;
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let visible = false;
    let overText = false;

    const canEnable = () =>
      pointerFine.matches && hoverHover.matches && !reduceMotion.matches;

    const setVisible = (next: boolean) => {
      visible = next;
      root.style.opacity = next && !overText ? "1" : "0";
    };

    const render = () => {
      frame = 0;
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate3d(-50%, -50%, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate3d(-50%, -50%, 0)`;

      if (Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1) {
        frame = window.requestAnimationFrame(render);
      }
    };

    const requestRender = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(render);
      }
    };

    const inspectTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        overText = false;
        root.dataset.hover = "false";
        root.dataset.project = "false";
        root.style.opacity = visible ? "1" : "0";
        return;
      }

      overText = Boolean(target.closest(TEXT_INPUT));
      const hover = !overText && Boolean(target.closest(INTERACTIVE));
      const project = !overText && Boolean(target.closest(PROJECT));

      root.dataset.hover = hover ? "true" : "false";
      root.dataset.project = project ? "true" : "false";
      root.style.opacity = visible && !overText ? "1" : "0";
    };

    const onMove = (event: PointerEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        setVisible(true);
      }

      inspectTarget(event.target);
      requestRender();
    };

    const onLeave = () => {
      setVisible(false);
    };

    const disable = () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.body.classList.remove("custom-cursor-active");
      setVisible(false);

      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const enable = () => {
      disable();

      if (!canEnable()) {
        return;
      }

      document.body.classList.add("custom-cursor-active");
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    };

    enable();
    pointerFine.addEventListener("change", enable);
    hoverHover.addEventListener("change", enable);
    reduceMotion.addEventListener("change", enable);

    return () => {
      pointerFine.removeEventListener("change", enable);
      hoverHover.removeEventListener("change", enable);
      reduceMotion.removeEventListener("change", enable);
      disable();
    };
  }, []);

  return (
    <div ref={rootRef} className="custom-cursor" aria-hidden="true">
      <div ref={ringRef} className="custom-cursor-ring" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}
