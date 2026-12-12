"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { cn } from "@/lib/cn";

type TechMarqueeProps = {
  items: readonly string[];
  className?: string;
};

/**
 * Banda de tecnologías con movimiento continuo y desplazamiento extra ligado
 * al scroll. Refuerza la idea de stack agnóstico sin convertir la home en una
 * lista de servicios.
 */
export function TechMarquee({ items, className }: TechMarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [50, -120]);
  const loop = [...items, ...items];

  return (
    <div ref={ref} className={cn("mask-fade-x overflow-hidden", className)}>
      <p className="sr-only">
        Trabajamos con tecnologías como {items.join(", ")}. El stack se define
        según el problema de cada proyecto.
      </p>
      <motion.div style={{ x: reducedMotion ? 0 : x }} className="w-max">
        <ul
          aria-hidden="true"
          className={cn(
            "flex w-max items-center gap-8 py-4",
            !reducedMotion && "marquee-track",
          )}
        >
          {loop.map((item, index) => (
            <li key={`${item}-${index}`} className="flex items-center gap-8">
              <span className="font-mono text-[11px] tracking-[0.22em] text-dim uppercase">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rotate-45 bg-gradient-brand"
              />
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
