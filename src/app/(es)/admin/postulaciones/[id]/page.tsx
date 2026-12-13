import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail, Phone, UserRound } from "lucide-react";

import { actualizarEstadoPostulacionAction } from "@/app/(es)/admin/actions";
import { AdminHeader } from "@/components/admin/admin-header";
import { DeletePostulacionButton } from "@/components/admin/delete-postulacion";
import { requireAdmin } from "@/lib/auth";
import { getLogoUrl } from "@/lib/brand";
import { formatFecha } from "@/lib/consultas/format";
import { obtenerPostulacion } from "@/lib/postulaciones/store";
import {
  estadoPostulacionLabels,
  estadosPostulacion,
  type EstadoPostulacion,
} from "@/lib/postulaciones/tipos";

export const metadata: Metadata = {
  title: "Detalle de postulación",
  robots: { index: false, follow: false, nocache: true },
};

export const dynamic = "force-dynamic";

type PostulacionPageProps = {
  params: Promise<{ id: string }>;
};

const uuidPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const estadoClasses: Record<EstadoPostulacion, string> = {
  nueva: "border-brand-yellow/30 bg-brand-yellow/10 text-brand-yellow",
  "en-revision": "border-brand-orange/30 bg-brand-orange/10 text-brand-orange",
  contactado: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  cerrada: "border-line bg-white/[0.03] text-muted",
};

export default async function PostulacionPage({
  params,
}: PostulacionPageProps) {
  await requireAdmin();

  const { id } = await params;
  if (!uuidPattern.test(id)) notFound();

  const postulacion = await obtenerPostulacion(id);
  if (!postulacion) notFound();

  const mailto = `mailto:${postulacion.email}?subject=${encodeURIComponent(
    `Re: Postulación ${id.slice(0, 8)} — INNOV`,
  )}`;

  return (
    <div className="min-h-dvh">
      <AdminHeader
        logoUrl={getLogoUrl()}
        title={id.slice(0, 8)}
        backHref="/admin/postulaciones"
        backLabel="Postulaciones"
      />

      <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
            Referencia
          </span>
          <span className="font-mono text-xs text-white/70">{id}</span>
          <span
            className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] ${estadoClasses[postulacion.estado]}`}
          >
            {estadoPostulacionLabels[postulacion.estado]}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
          {postulacion.nombre}
        </h1>
        <p className="mt-2 text-xs text-dim">
          Recibida el {formatFecha(postulacion.creadoEn)} · Se elimina el{" "}
          {formatFecha(postulacion.venceEn)}
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <section className="rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6">
              <h2 className="mono-label">Datos de la postulación</h2>
              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-dim uppercase">
                    <UserRound className="h-3 w-3" aria-hidden="true" />
                    Nombre
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">
                    {postulacion.nombre}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.12em] text-dim uppercase">
                    Área
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">
                    {postulacion.area}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-dim uppercase">
                    <Mail className="h-3 w-3" aria-hidden="true" />
                    Email
                  </dt>
                  <dd className="mt-1.5 text-sm">
                    <a
                      href={`mailto:${postulacion.email}`}
                      className="break-all text-brand-yellow underline-offset-2 hover:underline"
                    >
                      {postulacion.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-dim uppercase">
                    <Phone className="h-3 w-3" aria-hidden="true" />
                    Teléfono
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">
                    {postulacion.telefono ? (
                      <a
                        href={`tel:${postulacion.telefono.replace(/\s/g, "")}`}
                        className="underline-offset-2 hover:underline"
                      >
                        {postulacion.telefono}
                      </a>
                    ) : (
                      "—"
                    )}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[10px] tracking-[0.12em] text-dim uppercase">
                    Pregunta o comentario
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed whitespace-pre-wrap text-paper">
                    {postulacion.mensaje || "—"}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="mt-4 rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6">
              <h2 className="mono-label">Currículum</h2>
              <p className="mt-4 break-all text-sm text-paper">
                {postulacion.cvFileName}
              </p>
              <p className="mt-1 text-xs text-dim">
                {(postulacion.cvSize / 1024 / 1024).toFixed(2)} MB · Acceso
                privado
              </p>
              <a
                href={`/api/admin/postulaciones/${id}/cv`}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-line-strong bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-paper transition-colors hover:bg-white/[0.07]"
              >
                Descargar currículum
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </section>

            <section className="mt-4 rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6">
              <h2 className="mono-label">Consentimiento y privacidad</h2>
              <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-dim">Aceptado el</dt>
                  <dd className="mt-1 text-white/70">
                    {formatFecha(postulacion.aceptadoEn)}
                  </dd>
                </div>
                <div>
                  <dt className="text-dim">Versión de política</dt>
                  <dd className="mt-1 text-white/70">
                    {postulacion.privacidadVersion}
                  </dd>
                </div>
              </dl>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <section className="rounded-2xl border border-line bg-white/[0.02] p-5">
              <h2 className="mono-label">Estado</h2>
              <form
                action={actualizarEstadoPostulacionAction}
                className="mt-4 flex flex-col gap-3"
              >
                <input type="hidden" name="id" value={postulacion.id} />
                <label htmlFor="estado" className="sr-only">
                  Cambiar estado
                </label>
                <select
                  id="estado"
                  name="estado"
                  defaultValue={postulacion.estado}
                  className="w-full rounded-lg border border-line bg-black/30 px-3 py-2.5 text-sm text-paper focus:border-brand-yellow/60 focus:outline-none"
                >
                  {estadosPostulacion.map((estado) => (
                    <option key={estado} value={estado}>
                      {estadoPostulacionLabels[estado]}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-gradient-brand px-4 py-2.5 text-xs font-semibold text-ink transition-[filter] hover:brightness-110"
                >
                  Actualizar estado
                </button>
              </form>
            </section>

            <section className="mt-4 rounded-2xl border border-line bg-white/[0.02] p-5">
              <h2 className="mono-label">Acciones</h2>
              <a
                href={mailto}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line-strong bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-paper transition-colors hover:bg-white/[0.07]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Contactar por email
              </a>
              <div className="mt-3">
                <DeletePostulacionButton id={postulacion.id} />
              </div>
              <Link
                href="/admin/postulaciones"
                className="group mt-5 inline-flex items-center gap-1.5 text-[11px] text-dim transition-colors hover:text-paper"
              >
                Volver al listado
                <ArrowUpRight
                  className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
