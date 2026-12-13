import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Inbox, Search, TriangleAlert } from "lucide-react";

import { AdminHeader } from "@/components/admin/admin-header";
import { getLogoUrl } from "@/lib/brand";
import { requireAdmin } from "@/lib/auth";
import { formatFecha } from "@/lib/consultas/format";
import {
  contarPostulacionesPorEstado,
  listarPostulaciones,
} from "@/lib/postulaciones/store";
import {
  estadoPostulacionLabels,
  estadosPostulacion,
  isEstadoPostulacion,
  type EstadoPostulacion,
} from "@/lib/postulaciones/tipos";
import type { Postulacion } from "@/lib/postulaciones/tipos";

export const metadata: Metadata = {
  title: "Postulaciones",
  robots: { index: false, follow: false, nocache: true },
};

export const dynamic = "force-dynamic";

type PostulacionesPageProps = {
  searchParams: Promise<{ estado?: string; q?: string }>;
};

const estadoClasses: Record<EstadoPostulacion, string> = {
  nueva: "border-brand-yellow/30 bg-brand-yellow/10 text-brand-yellow",
  "en-revision": "border-brand-orange/30 bg-brand-orange/10 text-brand-orange",
  contactado: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  cerrada: "border-line bg-white/[0.03] text-muted",
};

function EstadoLabel({ estado }: { estado: EstadoPostulacion }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] ${estadoClasses[estado]}`}
    >
      {estadoPostulacionLabels[estado]}
    </span>
  );
}

function ApplicationRow({ postulacion }: { postulacion: Postulacion }) {
  return (
    <tr className="group border-b border-line/70 last:border-0 transition-colors hover:bg-white/[0.025]">
      <td className="px-4 py-3.5 font-mono text-[10px] whitespace-nowrap text-white/50">
        {postulacion.id.slice(0, 8)}
      </td>
      <td className="px-4 py-3.5">
        <p className="font-medium text-paper">{postulacion.nombre}</p>
        <p className="text-xs text-dim">{postulacion.email}</p>
      </td>
      <td className="px-4 py-3.5 text-xs text-white/70">{postulacion.area}</td>
      <td className="px-4 py-3.5 text-xs whitespace-nowrap text-dim">
        {formatFecha(postulacion.creadoEn)}
      </td>
      <td className="px-4 py-3.5">
        <EstadoLabel estado={postulacion.estado} />
      </td>
      <td className="px-4 py-3.5 text-right">
        <Link
          href={`/admin/postulaciones/${postulacion.id}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-line-strong group-hover:text-paper"
          aria-label={`Abrir postulación de ${postulacion.nombre}`}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </td>
    </tr>
  );
}

export default async function PostulacionesPage({
  searchParams,
}: PostulacionesPageProps) {
  await requireAdmin();

  const params = await searchParams;
  const estado = isEstadoPostulacion(params.estado) ? params.estado : undefined;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";

  let postulaciones: Postulacion[] = [];
  let counts: Record<EstadoPostulacion, number> = {
    nueva: 0,
    "en-revision": 0,
    contactado: 0,
    cerrada: 0,
  };
  let storageError: string | null = null;

  try {
    const [lista, totales] = await Promise.all([
      listarPostulaciones({ estado, q }),
      contarPostulacionesPorEstado(),
    ]);
    postulaciones = lista;
    counts = totales;
  } catch (error) {
    console.error("[admin] Error al leer las postulaciones:", error);
    storageError =
      "No se pudo acceder al almacenamiento de postulaciones. Intentá nuevamente más tarde.";
  }

  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  const hasFilters = Boolean(estado || q);

  return (
    <div className="min-h-dvh">
      <AdminHeader
        logoUrl={getLogoUrl()}
        title="Postulaciones"
        backHref="/admin"
        backLabel="Consultas"
      />

      <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
            Postulaciones recibidas
          </h1>
          <p className="mt-2 text-sm text-muted">
            {total === 0
              ? "Todavía no hay postulaciones registradas."
              : `${total} ${total === 1 ? "postulación registrada" : "postulaciones registradas"} en total.`}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
          {estadosPostulacion.map((value) => (
            <div
              key={value}
              className="rounded-xl border border-line bg-white/[0.02] px-4 py-3.5"
            >
              <p className="font-mono text-[9px] tracking-[0.16em] text-dim uppercase">
                {estadoPostulacionLabels[value]}
              </p>
              <p className="mt-1.5 font-display text-2xl font-semibold text-paper">
                {String(counts[value]).padStart(2, "0")}
              </p>
            </div>
          ))}
        </div>

        <form
          method="get"
          action="/admin/postulaciones"
          className="mt-8 flex flex-col gap-3 rounded-xl border border-line bg-white/[0.02] p-3 sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-dim"
              aria-hidden="true"
            />
            <label htmlFor="q" className="sr-only">
              Buscar postulaciones
            </label>
            <input
              id="q"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="Buscar por nombre, email o área"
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
              {estadosPostulacion.map((value) => (
                <option key={value} value={value}>
                  {estadoPostulacionLabels[value]}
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
                href="/admin/postulaciones"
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

        {postulaciones.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-line px-6 py-16 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white/[0.02]">
              <Inbox className="h-5 w-5 text-dim" aria-hidden="true" />
            </span>
            <p className="mt-4 text-sm font-medium text-paper">
              {hasFilters ? "No hay resultados para el filtro." : "Sin postulaciones por ahora."}
            </p>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted">
              {hasFilters
                ? "Probá con otro término o quitá los filtros."
                : "Las postulaciones enviadas desde la página de carreras van a aparecer acá."}
            </p>
          </div>
        ) : (
          <>
            <div className="mt-8 hidden overflow-hidden rounded-xl border border-line md:block">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">Listado de postulaciones recibidas</caption>
                <thead>
                  <tr className="border-b border-line bg-white/[0.03]">
                    <th scope="col" className="px-4 py-3 font-mono text-[9px] font-normal tracking-[0.14em] text-dim uppercase">
                      Referencia
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-[9px] font-normal tracking-[0.14em] text-dim uppercase">
                      Candidato/a
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-[9px] font-normal tracking-[0.14em] text-dim uppercase">
                      Área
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
                  {postulaciones.map((postulacion) => (
                    <ApplicationRow
                      key={postulacion.id}
                      postulacion={postulacion}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="mt-8 flex flex-col gap-3 md:hidden">
              {postulaciones.map((postulacion) => (
                <li key={postulacion.id}>
                  <Link
                    href={`/admin/postulaciones/${postulacion.id}`}
                    className="block rounded-xl border border-line bg-white/[0.02] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-paper">
                          {postulacion.nombre}
                        </p>
                        <p className="mt-0.5 text-xs text-dim">
                          {postulacion.email}
                        </p>
                      </div>
                      <EstadoLabel estado={postulacion.estado} />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
                      <span className="truncate text-xs text-muted">
                        {postulacion.area}
                      </span>
                      <span className="shrink-0 text-[10px] text-dim">
                        {formatFecha(postulacion.creadoEn)}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}
