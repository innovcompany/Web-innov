import {
  ArrowUpRight,
  Code2,
  Compass,
  GitBranch,
  LayoutDashboard,
  Plug,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { servicios, type ServicioIconKey } from "@/content/servicios";

const icons: Record<ServicioIconKey, LucideIcon> = {
  code: Code2,
  layers: LayoutDashboard,
  workflow: Workflow,
  plug: Plug,
  git: GitBranch,
  shield: ShieldCheck,
  compass: Compass,
};

export function ServicesOverview() {
  return (
    <section className="py-20 sm:py-28">
      <div className="shell">
        <div className="grid gap-5 md:grid-cols-2">
          {servicios.map((servicio, index) => {
            const Icon = icons[servicio.icon];
            return (
              <article
                key={servicio.id}
                className="group relative overflow-hidden rounded-2xl border border-line bg-white/[0.02] p-6 transition-colors hover:border-line-strong sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition-opacity group-hover:opacity-100"
                />
                <div className="flex items-start justify-between gap-5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-black/30">
                    <Icon className="h-5 w-5 text-brand-yellow" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-dim">
                    {servicio.index}
                  </span>
                </div>
                <h2 className="mt-6 text-xl font-semibold tracking-[-0.025em]">
                  {servicio.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {servicio.description}
                </p>
                <ul className="mt-5 flex flex-col gap-2">
                  {servicio.entregables.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-2 text-xs text-white/70">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/servicios/${servicio.id}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-yellow"
                >
                  Conocer el servicio
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <span className="sr-only">Servicio {index + 1} de 7</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
