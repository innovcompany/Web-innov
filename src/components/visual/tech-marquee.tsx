"use client";

import { useScrollDrift } from "@/components/motion/use-scroll-drift";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type TechMarqueeProps = {
  items: readonly string[];
  className?: string;
  locale?: Locale;
};

/**
 * Banda de tecnologías con movimiento continuo y desplazamiento extra ligado
 * al scroll. Refuerza la idea de stack agnóstico sin convertir la home en una
 * lista de servicios.
 */
export function TechMarquee({
  items,
  className,
  locale = "es",
}: TechMarqueeProps) {
  const ref = useScrollDrift<HTMLDivElement>({
    from: 50,
    to: -120,
    axis: "x",
    range: "through",
  });
  const loop = [...items, ...items];

  return (
    <div className={cn("mask-fade-x overflow-hidden", className)}>
      <p className="sr-only">
        {locale === "en"
          ? `We work with technologies such as ${items.join(", ")}. The stack is defined by each project's problem.`
          : `Trabajamos con tecnologías como ${items.join(", ")}. El stack se define según el problema de cada proyecto.`}
      </p>
      <div ref={ref} className="w-max">
        <ul
          aria-hidden="true"
          className="marquee-track flex w-max items-center gap-8 py-4"
        >
          {loop.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="font-mono text-[11px] tracking-[0.18em] text-dim uppercase"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
