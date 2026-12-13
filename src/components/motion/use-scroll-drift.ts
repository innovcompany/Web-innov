"use client";

import { useEffect, useRef, type RefObject } from "react";

type ScrollDriftOptions = {
  from: number;
  to: number;
  axis?: "x" | "y";
  /**
   * "drift": progreso desde que el elemento entra al 95% del viewport hasta
   * que su base llega al 10%. "through": desde que asoma por abajo hasta que
   * termina de pasar por arriba.
   */
  range?: "drift" | "through";
};

/**
 * Parallax liviano ligado al scroll. Lee el rect solo cuando el elemento está
 * cerca del viewport y escribe el transform una vez por frame. No re-renderiza
 * React y respeta prefers-reduced-motion.
 */
export function useScrollDrift<T extends HTMLElement>({
  from,
  to,
  axis = "y",
  range = "drift",
}: ScrollDriftOptions): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    let active = false;

    const update = () => {
      frame = 0;

      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const start = range === "through" ? viewport : viewport * 0.95;
      const end =
        range === "through" ? -rect.height : viewport * 0.1 - rect.height;
      const progress = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.min(1, Math.max(0, progress));
      const value = from + (to - from) * clamped;

      element.style.transform =
        axis === "x"
          ? `translate3d(${value.toFixed(2)}px, 0, 0)`
          : `translate3d(0, ${value.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!active || frame) return;
      frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        active = entries[0]?.isIntersecting ?? false;
        if (active) onScroll();
      },
      { rootMargin: "20% 0px" },
    );

    observer.observe(element);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      element.style.removeProperty("transform");
    };
  }, [axis, from, range, to]);

  return ref;
}
