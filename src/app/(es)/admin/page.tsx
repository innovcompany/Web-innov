import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  Inbox,
  Search,
  TriangleAlert,
} from "lucide-react";

import { AdminHeader } from "@/components/admin/admin-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { getLogoUrl } from "@/lib/brand";
import { requireAdmin } from "@/lib/auth";
import { listarConsultas, contarPorEstado } from "@/lib/consultas/store";
import { servicioLabel, formatFecha } from "@/lib/consultas/format";
import {
  estadoDescriptions,
  estadoLabels,
  estadosConsulta,
  isEstadoConsulta,
  type Consulta,
  type EstadoConsulta,
} from "@/lib/consultas/tipos";

export const metadata: Metadata = {
  title: "Consultas",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type AdminPageProps = {
  searchParams: Promise<{ estado?: string; q?: string }>;
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  await requireAdmin();

  const params = await searchParams;
  const estado = isEstadoConsulta(params.estado) ? params.estado : undefined;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";

  let consultas: Consulta[] = [];
  let counts: Record<EstadoConsulta, number> = {
    nueva: 0,
    "en-proceso": 0,
    finalizada: 0,
  };
  let storageError: string | null = null;

  try {
    const [lista, totales] = await Promise.all([
      listarConsultas({ estado, q }),
      contarPorEstado(),
    ]);
    consultas = lista;
    counts = totales;
  } catch (error) {
    console.error("[admin] Error al leer las consultas:", error);
    storageError =
      "No se pudo acceder al almacenamiento de consultas. Verificá permisos del directorio de datos (CONSULTAS_DATA_DIR).";
  }

  const total = counts.nueva + counts["en-proceso"] + counts.finalizada;
  const hasFilters = Boolean(estado || q);

  const stats = [
    { label: "Nuevas", value: counts.nueva, accent: "text-brand-yellow" },
    { label: "En proceso", value: counts["en-proceso"], accent: "text-brand-orange" },
    { label: "Finalizadas", value: counts.finalizada, accent: "text-white/60" },
    { label: "Total", value: total, accent: "text-paper" },
  ] as const;

  return (
    <div className="min-h-dvh">
      <AdminHeader logoUrl={getLogoUrl()} title="Consultas" backHref="/" backLabel="Inicio" />

      <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
              Consultas recibidas
            </h1>
            <p className="mt-2 text-sm text-muted">
              {total === 0
                ? "Todavía no hay consultas registradas."
                : `${total} ${total === 1 ? "consulta registrada" : "consultas registradas"} en total.`}
            </p>
          </div>

          <Link
            href="/admin/postulaciones"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-muted transition-colors hover:border-line-strong hover:text-paper"
          >
            Ver postulaciones
          </Link>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-muted transition-colors hover:border-line-strong hover:text-paper"
          >
            Abrir sitio público
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-line bg-white/[0.02] px-4 py-3.5"
            >
              <p className="font-mono text-[9px] tracking-[0.16em] text-dim uppercase">
                {stat.label}
              </p>
              <p className={`mt-1.5 font-display text-2xl font-semibold ${stat.accent}`}>
                {String(stat.value).padStart(2, "0")}
              </p>
            </div>
          ))}
        </div>

        <form
          method="get"
          action="/admin"
          className="mt-8 flex flex-col gap-3 rounded-xl border border-line bg-white/[0.02] p-3 sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-dim"
              aria-hidden="true"
            />
            <label htmlFor="q" className="sr-only">
              Buscar consultas
            </label>
            <input
              id="q"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="Buscar por nombre, email, empresa o referencia"
              className="w-full rounded-lg border border-line bg-black/30 py-2.5 pr-4 pl-10 text-sm text-paper placeholder:text-white/25 focus:border-brand-yellow/60 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="estado" className="sr-only">
              Estado
            </label>
            <select
              id="estado"
              name="estado"
              defaultValue={estado ?? ""}
              className="w-full rounded-lg border border-line bg-black/30 px-3 py-2.5 text-sm text-paper focus:border-brand-yellow/60 focus:outline-none sm:w-44"
            >
              <option value="">Todos los estados</option>
              {estadosConsulta.map((value) => (
                <option key={value} value={value}>
                  {estadoLabels[value]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-brand px-4 py-2.5 text-sm font-semibold text-ink transition-[filter] hover:brightness-110"
            >
              Filtrar
            </button>

            {hasFilters ? (
              <Link
                href="/admin"
                className="rounded-lg border border-line px-3.5 py-2.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-paper"
              >
                Limpiar
              </Link>
            ) : null}
          </div>
        </form>

        {storageError ? (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-brand-red/30 bg-brand-red/[0.08] px-4 py-3.5 text-sm text-white/80">
            <TriangleAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
              aria-hidden="true"
            />
            {storageError}
          </div>
        ) : null}

        {consultas.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-line px-6 py-16 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white/[0.02]">
              <Inbox className="h-5 w-5 text-dim" aria-hidden="true" />
            </span>
            <p className="mt-4 text-sm font-medium text-paper">
              {hasFilters ? "No hay resultados para el filtro." : "Sin consultas por ahora."}
            </p>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted">
              {hasFilters
                ? "Probá con otro término de búsqueda o quitá los filtros."
                : "Las consultas enviadas desde el formulario del sitio van a aparecer acá."}
            </p>
          </div>
        ) : (
          <>
            <div className="mt-8 hidden overflow-hidden rounded-xl border border-line md:block">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">Listado de consultas recibidas</caption>
                <thead>
                  <tr className="border-b border-line bg-white/[0.03]">
                    <th scope="col" className="px-4 py-3 font-mono text-[9px] font-normal tracking-[0.14em] text-dim uppercase">
                      Referencia
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-[9px] font-normal tracking-[0.14em] text-dim uppercase">
                      Contacto
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-[9px] font-normal tracking-[0.14em] text-dim uppercase">
                      Servicio
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-[9px] font-normal tracking-[0.14em] text-dim uppercase">
                      Fecha
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-[9px] font-normal tracking-[0.14em] text-dim uppercase">
                      Estado
                    </th>
                    <th scope="col" className="px-4 py-3">
                      <span className="sr-only">Abrir</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {consultas.map((consulta) => (
                    <tr
                      key={consulta.id}
                      className="group border-b border-line/70 last:border-0 transition-colors hover:bg-white/[0.025]"
                    >
                      <td className="px-4 py-3.5 font-mono text-[10px] whitespace-nowrap text-white/50">
                        {consulta.id}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-medium text-paper">{consulta.nombre}</p>
                        <p className="text-xs text-dim">
                          {consulta.empresa ? `${consulta.empresa} · ` : ""}
                          {consulta.email}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-white/70">
                        {servicioLabel(consulta.servicio)}
                      </td>
                      <td className="px-4 py-3.5 text-xs whitespace-nowrap text-dim">
                        {formatFecha(consulta.creadaEn)}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge estado={consulta.estado} />
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Link
                          href={`/admin/consultas/${consulta.id}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-line-strong group-hover:text-paper"
                          aria-label={`Abrir consulta ${consulta.id}`}
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="mt-8 flex flex-col gap-3 md:hidden">
              {consultas.map((consulta) => (
                <li key={consulta.id}>
                  <Link
                    href={`/admin/consultas/${consulta.id}`}
                    className="block rounded-xl border border-line bg-white/[0.02] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-paper">{consulta.nombre}</p>
                        <p className="mt-0.5 text-xs text-dim">
                          {consulta.empresa ? `${consulta.empresa} · ` : ""}
                          {consulta.email}
                        </p>
                      </div>
                      <StatusBadge estado={consulta.estado} />
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
                      <span className="font-mono text-[9px] tracking-[0.1em] text-white/40">
                        {consulta.id}
                      </span>
                      <span className="text-[10px] text-dim">
                        {formatFecha(consulta.creadaEn)}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {hasFilters && consultas.length > 0 ? (
          <p className="mt-4 font-mono text-[10px] tracking-[0.1em] text-dim uppercase">
            {consultas.length} resultado(s) · filtro:{" "}
            {estado ? estadoLabels[estado] : "todos"} {q ? `· "${q}"` : ""}
          </p>
        ) : null}

        <p className="mt-10 border-t border-line pt-5 text-[11px] leading-relaxed text-dim">
          Los estados disponibles son:{" "}
          {estadosConsulta
            .map((value) => `${estadoLabels[value]} — ${estadoDescriptions[value]}`)
            .join(" ")}
        </p>
      </main>
    </div>
  );
}
