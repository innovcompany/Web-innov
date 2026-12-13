import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail, MapPin, Phone, UserRound } from "lucide-react";

import { actualizarEstadoAction } from "@/app/(es)/admin/actions";
import { AdminHeader } from "@/components/admin/admin-header";
import { DeleteConsultaButton } from "@/components/admin/delete-consulta";
import { StatusBadge } from "@/components/admin/status-badge";
import { requireAdmin } from "@/lib/auth";
import { getLogoUrl } from "@/lib/brand";
import { servicioLabel, formatFecha } from "@/lib/consultas/format";
import { obtenerConsulta } from "@/lib/consultas/store";
import {
  estadoDescriptions,
  estadoLabels,
  estadosConsulta,
} from "@/lib/consultas/tipos";

export const metadata: Metadata = {
  title: "Detalle de consulta",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type ConsultaPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ConsultaPage({ params }: ConsultaPageProps) {
  await requireAdmin();

  const { id } = await params;
  const consulta = await obtenerConsulta(id);

  if (!consulta) notFound();

  const mailto = `mailto:${consulta.email}?subject=${encodeURIComponent(
    `Re: ${consulta.id} — Consulta desde innov.company`,
  )}`;

  return (
    <div className="min-h-dvh">
      <AdminHeader
        logoUrl={getLogoUrl()}
        title={consulta.id}
        backHref="/admin"
        backLabel="Consultas"
      />

      <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
            Referencia
          </span>
          <span className="font-mono text-xs text-white/70">{consulta.id}</span>
          <StatusBadge estado={consulta.estado} />
        </div>

        <h1 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-paper sm:text-3xl">
          {consulta.nombre}
          {consulta.empresa ? (
            <span className="text-muted"> · {consulta.empresa}</span>
          ) : null}
        </h1>

        <p className="mt-2 text-xs text-dim">
          Recibida el {formatFecha(consulta.creadaEn)} · Actualizada el{" "}
          {formatFecha(consulta.actualizadaEn)}
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <section className="rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6">
              <h2 className="mono-label">Mensaje</h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed whitespace-pre-wrap text-white/85">
                {consulta.mensaje}
              </p>
            </section>

            <section className="mt-4 rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6">
              <h2 className="mono-label">Datos de contacto</h2>

              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-dim uppercase">
                    <UserRound className="h-3 w-3" aria-hidden="true" />
                    Nombre
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">{consulta.nombre}</dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-dim uppercase">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    Empresa
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">
                    {consulta.empresa ?? "—"}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-dim uppercase">
                    <Mail className="h-3 w-3" aria-hidden="true" />
                    Email
                  </dt>
                  <dd className="mt-1.5 text-sm">
                    <a
                      href={`mailto:${consulta.email}`}
                      className="break-all text-brand-yellow underline-offset-2 hover:underline"
                    >
                      {consulta.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-dim uppercase">
                    <Phone className="h-3 w-3" aria-hidden="true" />
                    Teléfono
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">
                    {consulta.telefono ? (
                      <a
                        href={`tel:${consulta.telefono.replace(/\s/g, "")}`}
                        className="underline-offset-2 hover:underline"
                      >
                        {consulta.telefono}
                      </a>
                    ) : (
                      "—"
                    )}
                  </dd>
                </div>

                <div className="sm:col-span-2">
                  <dt className="text-[10px] tracking-[0.12em] text-dim uppercase">
                    Servicio de interés
                  </dt>
                  <dd className="mt-1.5 text-sm text-paper">
                    {servicioLabel(consulta.servicio)}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="mt-4 rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6">
              <details>
                <summary className="cursor-pointer font-mono text-[10px] tracking-[0.14em] text-dim uppercase transition-colors hover:text-paper">
                  Datos técnicos del envío
                </summary>
                <dl className="mt-4 flex flex-col gap-3 text-xs">
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                    <dt className="text-dim">IP (hash)</dt>
                    <dd className="font-mono break-all text-white/60">
                      {consulta.meta.ipHash ?? "—"}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                    <dt className="text-dim">Origen</dt>
                    <dd className="break-all text-white/60">
                      {consulta.meta.referer ?? "—"}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                    <dt className="shrink-0 text-dim">Agente</dt>
                    <dd className="break-all text-white/60">
                      {consulta.meta.userAgent ?? "—"}
                    </dd>
                  </div>
                </dl>
              </details>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <section className="rounded-2xl border border-line bg-white/[0.02] p-5">
              <h2 className="mono-label">Estado</h2>

              <div className="mt-4 flex items-center justify-between gap-3">
                <StatusBadge estado={consulta.estado} />
                <span className="text-right text-[10px] leading-relaxed text-dim">
                  {estadoDescriptions[consulta.estado]}
                </span>
              </div>

              <form action={actualizarEstadoAction} className="mt-5 flex flex-col gap-3">
                <input type="hidden" name="id" value={consulta.id} />
                <label htmlFor="estado" className="sr-only">
                  Cambiar estado
                </label>
                <select
                  id="estado"
                  name="estado"
                  defaultValue={consulta.estado}
                  className="w-full rounded-lg border border-line bg-black/30 px-3 py-2.5 text-sm text-paper focus:border-brand-yellow/60 focus:outline-none"
                >
                  {estadosConsulta.map((value) => (
                    <option key={value} value={value}>
                      {estadoLabels[value]}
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
                Responder por email
              </a>

              <div className="mt-3">
                <DeleteConsultaButton id={consulta.id} />
              </div>

              <Link
                href="/admin"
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
