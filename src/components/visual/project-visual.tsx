import { cn } from "@/lib/cn";
import type { ProyectoPreview } from "@/content/proyectos";
import type { Locale } from "@/lib/i18n";

type ProjectVisualProps = {
  preview: ProyectoPreview;
  accent: readonly [string, string];
  className?: string;
  locale?: Locale;
};

type Labels = {
  demo: string;
  dashboardLabel: string;
  open: string;
  inProgress: string;
  closed: string;
  activity: string;
  pipelineLabel: string;
  request: string;
  validation: string;
  assignment: string;
  notification: string;
  waiting: string;
  portalLabel: string;
  name: string;
  email: string;
  message: string;
  send: string;
  received: string;
  done: string;
  adminAccess: string;
};

const labels: Record<Locale, Labels> = {
  es: {
    demo: "demo",
    dashboardLabel: "panel · operaciones",
    open: "abiertos",
    inProgress: "en curso",
    closed: "cerrados",
    activity: "actividad",
    pipelineLabel: "pipeline · automatización",
    request: "solicitud",
    validation: "validación",
    assignment: "asignación",
    notification: "notificación",
    waiting: "en espera",
    portalLabel: "portal · consultas",
    name: "nombre",
    email: "email",
    message: "mensaje",
    send: "enviar consulta",
    received: "recibida",
    done: "finalizada",
    adminAccess: "acceso admin",
  },
  en: {
    demo: "demo",
    dashboardLabel: "operations · panel",
    open: "open",
    inProgress: "in progress",
    closed: "closed",
    activity: "activity",
    pipelineLabel: "pipeline · automation",
    request: "request",
    validation: "validation",
    assignment: "assignment",
    notification: "notification",
    waiting: "waiting",
    portalLabel: "portal · inquiries",
    name: "name",
    email: "email",
    message: "message",
    send: "send inquiry",
    received: "received",
    done: "completed",
    adminAccess: "admin access",
  },
  pt: {
    demo: "demonstração",
    dashboardLabel: "painel · operações",
    open: "abertos",
    inProgress: "em andamento",
    closed: "concluídos",
    activity: "atividade",
    pipelineLabel: "fluxo · automação",
    request: "solicitação",
    validation: "validação",
    assignment: "atribuição",
    notification: "notificação",
    waiting: "aguardando",
    portalLabel: "portal · consultas",
    name: "nome",
    email: "e-mail",
    message: "mensagem",
    send: "enviar consulta",
    received: "recebida",
    done: "concluída",
    adminAccess: "acesso admin",
  },
};

function Shell({
  children,
  label,
  accent,
  t,
}: {
  children: React.ReactNode;
  label: string;
  accent: readonly [string, string];
  t: Labels;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-black"
      style={{
        backgroundImage: `radial-gradient(120% 90% at 15% 0%, color-mix(in srgb, ${accent[0]} 12%, transparent), transparent 55%), radial-gradient(100% 90% at 100% 100%, color-mix(in srgb, ${accent[1]} 14%, transparent), transparent 60%)`,
      }}
    >
      <div className="absolute inset-0 bg-grid-fine opacity-60" />
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-white/[0.06] bg-black/30 px-3 py-2 backdrop-blur">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        </div>
        <span className="font-mono text-[8px] tracking-[0.16em] text-white/35 uppercase">
          {label}
        </span>
        <span className="font-mono text-[8px] text-white/25">{t.demo}</span>
      </div>
      <div className="absolute inset-x-0 top-[30px] bottom-0">{children}</div>
      <div
        className="pointer-events-none absolute inset-x-0 top-[30px] h-16 animate-scan bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.05),transparent)]"
        style={{ animationDelay: "1.2s" }}
      />
    </div>
  );
}

function DashboardVisual({
  accent,
  t,
}: {
  accent: readonly [string, string];
  t: Labels;
}) {
  const bars = [42, 68, 34, 82, 56, 74, 48, 88, 62, 78, 51, 92];

  return (
    <Shell label={t.dashboardLabel} accent={accent} t={t}>
      <div className="flex h-full flex-col gap-2.5 p-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: t.open, value: "24" },
            { label: t.inProgress, value: "08" },
            { label: t.closed, value: "132" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1.5"
            >
              <p className="font-mono text-[7px] tracking-[0.14em] text-white/35 uppercase">
                {stat.label}
              </p>
              <p className="mt-0.5 font-display text-sm font-semibold text-white/85">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-1 gap-2">
          <div className="flex-1 rounded-md border border-white/[0.07] bg-black/25 p-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[7px] tracking-[0.12em] text-white/35 uppercase">
                {t.activity}
              </span>
              <span className="h-1 w-8 rounded-full bg-white/10" />
            </div>
            <div className="mt-2 flex h-[calc(100%-14px)] items-end gap-1">
              {bars.map((height, index) => (
                <span
                  key={`${height}-${index}`}
                  className="flex-1 rounded-sm opacity-80"
                  style={{
                    height: `${height}%`,
                    backgroundImage: `linear-gradient(180deg, ${accent[0]}, ${accent[1]})`,
                    opacity: 0.35 + (index % 4) * 0.15,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="hidden w-[38%] flex-col gap-1.5 sm:flex">
            {[
              ["INN-4821", t.inProgress],
              ["INN-4820", t.open],
              ["INN-4819", t.closed],
              ["INN-4818", t.open],
            ].map(([id, state], index) => (
              <div
                key={id}
                className="flex items-center justify-between rounded-md border border-white/[0.06] bg-white/[0.025] px-2 py-1.5"
                style={{ opacity: 1 - index * 0.16 }}
              >
                <span className="font-mono text-[7px] text-white/50">{id}</span>
                <span
                  className="h-1 w-1 rounded-full"
                  style={{ background: accent[index % 2] }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

function PipelineVisual({
  accent,
  t,
}: {
  accent: readonly [string, string];
  t: Labels;
}) {
  const steps = [t.request, t.validation, t.assignment, t.notification];

  return (
    <Shell label={t.pipelineLabel} accent={accent} t={t}>
      <div className="flex h-full flex-col justify-center gap-3 px-4">
        {steps.map((step, index) => (
          <div key={step} className="relative flex items-center gap-3">
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute top-6 left-[11px] h-4 w-px"
                style={{
                  backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${accent[0]} 67%, transparent), color-mix(in srgb, ${accent[1]} 33%, transparent))`,
                }}
              />
            ) : null}

            <span
              className="relative z-10 flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/60 font-mono text-[7px] text-white/60"
              style={{
                boxShadow: index <= 2 ? `0 0 14px -4px ${accent[0]}` : undefined,
              }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="flex flex-1 items-center justify-between rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5">
              <span className="font-mono text-[8px] tracking-[0.1em] text-white/55">
                {step}
              </span>
              <span
                className="font-mono text-[7px]"
                style={{ color: index <= 2 ? accent[0] : "rgba(255,255,255,0.25)" }}
              >
                {index <= 2 ? "ok" : t.waiting}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

function PortalVisual({
  accent,
  t,
}: {
  accent: readonly [string, string];
  t: Labels;
}) {
  return (
    <Shell label={t.portalLabel} accent={accent} t={t}>
      <div className="grid h-full grid-cols-5 gap-2 p-3">
        <div className="col-span-3 flex flex-col gap-1.5">
          {[t.name, t.email].map((field) => (
            <div
              key={field}
              className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1.5"
            >
              <p className="font-mono text-[6px] tracking-[0.14em] text-white/30 uppercase">
                {field}
              </p>
              <div className="mt-1 h-1 w-2/3 rounded-full bg-white/15" />
            </div>
          ))}

          <div className="flex-1 rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1.5">
            <p className="font-mono text-[6px] tracking-[0.14em] text-white/30 uppercase">
              {t.message}
            </p>
            <div className="mt-1.5 space-y-1">
              <div className="h-1 w-full rounded-full bg-white/10" />
              <div className="h-1 w-5/6 rounded-full bg-white/10" />
              <div className="h-1 w-3/4 rounded-full bg-white/10" />
            </div>
          </div>

          <div
            className="rounded-md px-2 py-1.5 text-center font-mono text-[7px] font-semibold tracking-[0.1em] text-black uppercase"
            style={{ backgroundImage: `linear-gradient(110deg, ${accent[0]}, ${accent[1]})` }}
          >
            {t.send}
          </div>
        </div>

        <div className="col-span-2 flex flex-col gap-1.5">
          <div className="rounded-md border border-white/[0.07] bg-white/[0.03] p-2">
            <div className="flex items-center gap-1">
              <span
                className="flex h-3 w-3 items-center justify-center rounded-full text-[6px] text-black"
                style={{ background: accent[0] }}
              >
                ✓
              </span>
              <span className="font-mono text-[6px] text-white/50">{t.received}</span>
            </div>
            <p className="mt-1 font-mono text-[6px] text-white/30">INN-2401</p>
          </div>

          {[t.inProgress, t.done].map((state, index) => (
            <div
              key={state}
              className="rounded-md border border-white/[0.06] px-2 py-1.5"
              style={{ opacity: 0.8 - index * 0.2 }}
            >
              <p className="font-mono text-[6px] tracking-[0.1em] text-white/45">
                {state}
              </p>
              <div className="mt-1 h-1 w-full rounded-full bg-white/10" />
            </div>
          ))}

          <div className="mt-auto rounded-md border border-white/[0.06] bg-black/30 p-2">
            <div className="flex items-center gap-1">
              <span
                className="h-1 w-1 rounded-full"
                style={{ background: accent[1] }}
              />
              <span className="font-mono text-[6px] text-white/35">{t.adminAccess}</span>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

export function ProjectVisual({
  preview,
  accent,
  className,
  locale = "es",
}: ProjectVisualProps) {
  const t = labels[locale];

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {preview === "dashboard" ? <DashboardVisual accent={accent} t={t} /> : null}
      {preview === "pipeline" ? <PipelineVisual accent={accent} t={t} /> : null}
      {preview === "portal" ? <PortalVisual accent={accent} t={t} /> : null}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(0,0,0,0.55))]"
      />
    </div>
  );
}
