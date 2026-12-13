"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "fade" | "left" | "right" | "scale" | "blur";
  /** Renderiza visible desde el primer paint (contenido above-the-fold). */
  immediate?: boolean;
};

/**
 * Revela el contenido al entrar en viewport mediante IntersectionObserver
 * (una sola vez, sin listeners de scroll). La animación se define en CSS y
 * se anula con prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (immediate) return;

    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // También se revela si el elemento quedó por encima del viewport
          // (saltos por ancla o scroll muy rápido): nunca debe quedar oculto.
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            element.classList.add("is-visible");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "9999px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      data-reveal={variant}
      className={cn(immediate && "is-visible", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
