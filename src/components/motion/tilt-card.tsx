"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/cn";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Inclinación 3D suave siguiendo el puntero. Se desactiva en dispositivos
 * táctiles y con prefers-reduced-motion. Usa rAF para no escribir estilos
 * en cada evento.
 */
export function TiltCard({ children, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const noHover = window.matchMedia("(hover: none)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (noHover || reduced) return;

    let frame = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      element.style.transform = "";
    };

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const relativeX = (event.clientX - rect.left) / rect.width - 0.5;
      const relativeY = (event.clientY - rect.top) / rect.height - 0.5;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.transform = `perspective(1000px) rotateX(${(-relativeY * 5.5).toFixed(2)}deg) rotateY(${(relativeX * 7.5).toFixed(2)}deg)`;
        element.style.setProperty("--mx", `${((relativeX + 0.5) * 100).toFixed(1)}%`);
        element.style.setProperty("--my", `${((relativeY + 0.5) * 100).toFixed(1)}%`);
      });
    };

    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", reset);

    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-transform duration-500 [transition-timing-function:var(--ease-brand)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
