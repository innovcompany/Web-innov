"use client";

import { useScrollDrift } from "@/components/motion/use-scroll-drift";
import type { ReactNode } from "react";

type ScrollDriftProps = {
  children: ReactNode;
  className?: string;
  distance?: number;
  axis?: "x" | "y";
  from?: number;
  to?: number;
};

/**
 * Movimiento suave ligado al scroll. Se usa para dar profundidad sin
 * distraer: los elementos se desplazan pocos píxeles mientras la sección
 * atraviesa el viewport.
 */
export function ScrollDrift({
  children,
  className,
  distance = 16,
  axis = "y",
  from,
  to,
}: ScrollDriftProps) {
  const ref = useScrollDrift<HTMLDivElement>({
    from: from ?? distance,
    to: to ?? -distance,
    axis,
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
