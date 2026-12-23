import {
  Activity,
  Boxes,
  Cpu,
  Database,
  Network,
  ShieldCheck,
} from "lucide-react";

const modules = [
  {
    label: "Arquitectura",
    detail: "Decisiones claras",
    icon: Cpu,
  },
  {
    label: "Producto",
    detail: "Experiencias útiles",
    icon: Boxes,
  },
  {
    label: "Datos",
    detail: "Información visible",
    icon: Database,
  },
  {
    label: "Automatización",
    detail: "Procesos consistentes",
    icon: Network,
  },
] as const;

export function HeroSystemPanel() {
  return (
    <div className="relative w-full">
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-brand-orange/[0.12] blur-[70px]"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.12] bg-black/70 p-2 shadow-[0_45px_140px_-55px_color-mix(in_srgb,var(--color-brand-orange)_58%,transparent)] backdrop-blur-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/70 to-transparent"
        />

        <div className="overflow-hidden rounded-[1.55rem] border border-white/[0.06] bg-black/95">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
              <span className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase">
                INNOV / Operations
              </span>
            </div>
            <span className="flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-brand-yellow uppercase">
              <Activity className="h-3 w-3" aria-hidden="true" />
              En línea
            </span>
          </div>

          <div className="grid gap-4 p-4 sm:grid-cols-[1.1fr_0.9fr] sm:p-5">
            <div className="relative min-h-[19rem] overflow-hidden rounded-2xl border border-white/[0.07] bg-black/45">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-grid-fine opacity-[0.42]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--color-brand-yellow)_14%,transparent),transparent_52%)]"
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute h-44 w-44 rounded-full border border-brand-yellow/[0.18]"
                />
                <div
                  aria-hidden="true"
                  className="absolute h-32 w-32 animate-spin-slow rounded-full border border-dashed border-brand-orange/[0.28]"
                />
                <div
                  aria-hidden="true"
                  className="absolute h-20 w-20 rounded-full border border-brand-red/[0.32] shadow-[0_0_45px_-12px_color-mix(in_srgb,var(--color-brand-red)_80%,transparent)]"
                />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-brand text-ink shadow-[0_0_45px_-10px_color-mix(in_srgb,var(--color-brand-yellow)_85%,transparent)]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>

              <div className="absolute top-4 left-4 rounded-full border border-white/[0.08] bg-black/55 px-3 py-1.5 font-mono text-[8px] tracking-[0.16em] text-white/45 uppercase backdrop-blur">
                Estrategia
              </div>
              <div className="absolute right-4 bottom-4 rounded-full border border-white/[0.08] bg-black/55 px-3 py-1.5 font-mono text-[8px] tracking-[0.16em] text-white/45 uppercase backdrop-blur">
                Evolución
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 font-mono text-[8px] tracking-[0.14em] text-dim uppercase">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-brand-yellow" />
                Core activo
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {modules.map(({ label, detail, icon: Icon }, index) => (
                <div
                  key={label}
                  className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-3 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-brand-yellow/25 hover:bg-white/[0.045]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-black/40 text-brand-yellow">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-paper">
                      {label}
                    </span>
                    <span className="mt-0.5 block text-[10px] leading-relaxed text-dim">
                      {detail}
                    </span>
                  </span>
                  <span className="font-mono text-[8px] text-white/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 border-t border-white/[0.07]">
            {[
              ["Sistema", "Operativo"],
              ["Entrega", "Visible"],
              ["Evolución", "Continua"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="border-r border-white/[0.07] px-4 py-3 last:border-r-0"
              >
                <p className="font-mono text-[8px] tracking-[0.14em] text-dim uppercase">
                  {label}
                </p>
                <p className="mt-1 text-[10px] font-medium text-white/75">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
