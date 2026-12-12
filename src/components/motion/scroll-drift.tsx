"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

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
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "end 10%"],
  });
  const value = useTransform(
    scrollYProgress,
    [0, 1],
    [from ?? distance, to ?? -distance],
  );

  return (
    <motion.div
      ref={ref}
      className={className}
      style={axis === "x" ? { x: reducedMotion ? 0 : value } : { y: reducedMotion ? 0 : value }}
    >
      {children}
    </motion.div>
  );
}
