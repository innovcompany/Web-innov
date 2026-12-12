import { ArrowRight, Compass, Network, ShieldCheck } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";

const points = [
  {
    label: "Estrategia",
    detail: "Problema, alcance y prioridad.",
    icon: Compass,
  },
  {
    label: "Ingeniería",
    detail: "Arquitectura, producto y calidad.",
    icon: ShieldCheck,
  },
  {
    label: "Evolución",
    detail: "Datos, automatización y crecimiento.",
    icon: Network,
  },
] as const;

export function HeroSidePanel() {
  return (
    <aside className="relative overflow-hidden rounded-[2rem] border border-white/[0.12] bg-black/70 p-6 backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/70 to-transparent"
      />

      <p className="mono-label">INNOV / enfoque</p>
      <h2 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.035em] text-paper">
        Una sola arquitectura para construir mejor.
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        Ordenamos el problema, elegimos la tecnología y mantenemos visible el
        estado de la solución.
      </p>

      <div className="mt-7 flex flex-col gap-3">
        {points.map(({ label, detail, icon: Icon }, index) => (
          <div
            key={label}
            className="flex items-start gap-3 border-t border-white/[0.08] pt-4"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-black text-brand-yellow">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium text-paper">
                {String(index + 1).padStart(2, "0")} · {label}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-dim">
                {detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      <ButtonLink href="/empresa" variant="ghost" className="mt-8 px-0">
        Conocé INNOV.company
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </ButtonLink>
    </aside>
  );
}
