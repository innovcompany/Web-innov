export default function Home() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />

      <div className="relative flex flex-col items-center text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-muted">
          Etapa 0 — Fundaciones
        </p>

        <h1 className="mt-7 font-display text-[clamp(2.75rem,9vw,7rem)] leading-none font-semibold tracking-[-0.045em]">
          INNOV<span className="text-gradient">.company</span>
        </h1>

        <p className="mt-7 max-w-sm text-sm leading-relaxed text-muted">
          Base técnica y sistema visual listos. El sitio se construye en las
          próximas etapas.
        </p>

        <div className="mt-10 h-px w-24 bg-gradient-brand" aria-hidden="true" />
      </div>
    </main>
  );
}
