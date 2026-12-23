import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, KeyRound, ShieldAlert } from "lucide-react";

import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/ui/logo";
import { isAdminConfigured, isAuthenticated } from "@/lib/auth";
import { getLogoUrl } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Acceso al panel",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const authenticated = await isAuthenticated();
  if (authenticated) redirect("/admin");

  const configured = isAdminConfigured();
  const logoUrl = getLogoUrl();

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.16] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[24rem] w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-orange)_12%,transparent),transparent_65%)] blur-3xl"
      />

      <div className="relative w-full max-w-sm">
        <div className="flex justify-center">
          <Logo src={logoUrl} adaptive />
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface/70 p-7 backdrop-blur-xl">
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-[4.4rem] h-px bg-gradient-to-r from-transparent via-brand-yellow/40 to-transparent"
          />

          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.03]">
            <KeyRound className="h-4.5 w-4.5 text-brand-yellow" aria-hidden="true" />
          </span>

          <h1 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-paper">
            Panel de consultas
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            {configured
              ? "Ingresá la contraseña de administración para continuar."
              : "El acceso está deshabilitado hasta configurar las credenciales."}
          </p>

          {configured ? (
            <LoginForm />
          ) : (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-brand-yellow/25 bg-brand-yellow/[0.06] p-4">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow"
                aria-hidden="true"
              />
              <div className="text-xs leading-relaxed text-muted">
                <p className="font-medium text-paper">Configuración pendiente</p>
                <p className="mt-1.5">
                  Definí <code className="font-mono text-brand-yellow">ADMIN_PASSWORD</code>{" "}
                  (mínimo 8 caracteres) y{" "}
                  <code className="font-mono text-brand-yellow">AUTH_SECRET</code> (mínimo
                  16) en <code className="font-mono text-brand-yellow">.env.local</code>.
                  Luego reiniciá el servidor.
                </p>
                <p className="mt-2 text-dim">
                  No existe usuario ni contraseña por defecto.
                </p>
              </div>
            </div>
          )}
        </div>

        <Link
          href="/"
          className="group mt-6 flex items-center justify-center gap-2 font-mono text-[10px] tracking-[0.16em] text-dim uppercase transition-colors hover:text-paper"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          Volver al sitio
        </Link>
      </div>
    </main>
  );
}
