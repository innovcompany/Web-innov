"use client";

import { useEffect, useRef } from "react";

/**
 * Halo sutil que sigue al puntero. Refuerza la sensación tecnológica sin
 * capturar eventos. Se desactiva en dispositivos táctiles y con
 * prefers-reduced-motion.
 */
export function PointerSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!canHover || reduced) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      element.style.setProperty("--glow-x", `${x}px`);
      element.style.setProperty("--glow-y", `${y}px`);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      element.style.opacity = "1";
      if (frame) return;
      frame = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      element.style.opacity = "0";
    };

    element.style.opacity = "0";
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-glow pointer-events-none fixed inset-0 z-[4] mix-blend-screen"
    />
  );
}
