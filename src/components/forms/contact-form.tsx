"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  TriangleAlert,
} from "lucide-react";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import { servicioOptions } from "@/content/servicios";
import { whatsappHref } from "@/content/site";
import { cn } from "@/lib/cn";
import type { AtribucionConsulta } from "@/lib/consultas/tipos";

type FormValues = {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  servicio: string;
  mensaje: string;
  acepta: boolean;
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;

type Status = "idle" | "submitting" | "error" | "success";

const INITIAL_VALUES: FormValues = {
  nombre: "",
  empresa: "",
  email: "",
  telefono: "",
  servicio: "",
  mensaje: "",
  acepta: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s().-]{5,}$/;

function readUtmParam(
  params: URLSearchParams,
  name: string,
): string | undefined {
  const value = params.get(name)?.trim();
  return value ? value.slice(0, 200) : undefined;
}

function getAtribucion(): AtribucionConsulta {
  const params = new URLSearchParams(window.location.search);
  let urlOrigen: string | undefined;

  if (document.referrer) {
    try {
      const referrer = new URL(document.referrer);
      if (referrer.protocol === "http:" || referrer.protocol === "https:") {
        urlOrigen = referrer.toString().slice(0, 2048);
      }
    } catch {
      urlOrigen = undefined;
    }
  }

  return {
    urlOrigen,
    paginaEntrada: window.location.pathname.slice(0, 512),
    utmSource: readUtmParam(params, "utm_source"),
    utmMedium: readUtmParam(params, "utm_medium"),
    utmCampaign: readUtmParam(params, "utm_campaign"),
    utmContent: readUtmParam(params, "utm_content"),
    utmTerm: readUtmParam(params, "utm_term"),
    canalContacto: "formulario",
  };
}

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (values.nombre.trim().length < 2) {
    errors.nombre = "Ingresá tu nombre y apellido.";
  } else if (values.nombre.trim().length > 80) {
    errors.nombre = "El nombre es demasiado largo.";
  }

  if (values.empresa.trim().length > 100) {
    errors.empresa = "El nombre de la empresa es demasiado largo.";
  }

  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "Ingresá un email válido.";
  }

  if (values.telefono.trim().length > 0 && !PHONE_RE.test(values.telefono.trim())) {
    errors.telefono = "Ingresá un teléfono válido.";
  }

  if (!values.servicio) {
    errors.servicio = "Elegí el servicio que te interesa.";
  }

  if (values.mensaje.trim().length < 20) {
    errors.mensaje = "Contanos un poco más sobre el proyecto (mínimo 20 caracteres).";
  } else if (values.mensaje.trim().length > 2000) {
    errors.mensaje = "El mensaje supera los 2000 caracteres.";
  }

  if (!values.acepta) {
    errors.acepta = "Tenés que aceptar la política de privacidad.";
  }

  return errors;
}

const inputBase =
  "w-full rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-paper placeholder:text-white/25 transition-[border-color,background-color,box-shadow] duration-300 focus:bg-white/[0.04] focus:outline-none";

type ContactFormProps = {
  initialService?: string;
};

export function ContactForm({ initialService }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    ...INITIAL_VALUES,
    servicio: initialService ?? "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef<number>(0);
  const idempotencyKey = useRef<string>("");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const whatsapp = whatsappHref();

  const ensureIdempotencyKey = () => {
    if (!idempotencyKey.current) {
      idempotencyKey.current = globalThis.crypto.randomUUID();
    }
    return idempotencyKey.current;
  };

  const setField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const onChange = (key: keyof FormValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setField(key, event.target.value);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setMessage("Revisá los campos marcados antes de enviar.");
      return;
    }

    setStatus("submitting");
    setMessage(null);

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: honeypot,
          elapsedMs: startedAt.current > 0 ? Date.now() - startedAt.current : 0,
          idempotencyKey: ensureIdempotencyKey(),
          atribucion: getAtribucion(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok: true; id: string }
        | { ok: false; message?: string; fieldErrors?: FieldErrors }
        | null;

      if (!response.ok || !payload || payload.ok !== true) {
        const fieldErrors = payload && "fieldErrors" in payload ? payload.fieldErrors : undefined;
        if (fieldErrors) setErrors(fieldErrors);

        setStatus("error");
        setMessage(
          payload && "message" in payload && payload.message
            ? payload.message
            : "No pudimos registrar la consulta. Intentá nuevamente.",
        );
        return;
      }

      setReference(payload.id);
      setStatus("success");
      idempotencyKey.current = "";
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus("error");
      setMessage(
        "No pudimos conectar con el servidor. Revisá tu conexión e intentá nuevamente.",
      );
    }
  };

  const restart = () => {
    setStatus("idle");
    setMessage(null);
    setReference(null);
    idempotencyKey.current = "";
    startedAt.current = Date.now();
  };

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-brand-yellow/60 to-transparent"
      />

      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface/70 p-6 backdrop-blur-xl sm:p-8">
        <AnimatePresence mode="wait">
          {status === "success" && reference ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex min-h-[28rem] flex-col items-start justify-center"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-brand-yellow/30 bg-brand-yellow/10">
                <CheckCircle2
                  className="h-7 w-7 text-brand-yellow"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </span>

              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-paper">
                Recibimos tu consulta.
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                La guardamos en nuestro sistema con el número de referencia{" "}
                <span className="font-mono text-xs text-brand-yellow">{reference}</span>.
                El equipo va a revisarla y responderte al email que indicaste.
              </p>

              <button
                type="button"
                onClick={restart}
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-paper underline-offset-4 hover:underline"
              >
                Enviar otra consulta
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onSubmit={submit}
              noValidate
              className="flex flex-col gap-5"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="mono-label">Formulario de contacto</p>
                <span className="font-mono text-[10px] tracking-[0.14em] text-dim uppercase">
                  * obligatorio
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="nombre" className="mb-2 block text-xs font-medium text-white/75">
                    Nombre y apellido <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    autoComplete="name"
                    value={values.nombre}
                    onChange={onChange("nombre")}
                    aria-invalid={errors.nombre ? true : undefined}
                    aria-describedby={errors.nombre ? "error-nombre" : undefined}
                    className={cn(
                      inputBase,
                      errors.nombre
                        ? "border-brand-red/60 focus:border-brand-red"
                        : "border-line focus:border-brand-yellow/60",
                    )}
                    placeholder="Tu nombre"
                  />
                  {errors.nombre ? (
                    <p id="error-nombre" role="alert" className="mt-1.5 text-xs text-brand-red">
                      {errors.nombre}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="empresa" className="mb-2 block text-xs font-medium text-white/75">
                    Empresa
                  </label>
                  <input
                    id="empresa"
                    name="empresa"
                    type="text"
                    autoComplete="organization"
                    value={values.empresa}
                    onChange={onChange("empresa")}
                    aria-invalid={errors.empresa ? true : undefined}
                    aria-describedby={errors.empresa ? "error-empresa" : undefined}
                    className={cn(
                      inputBase,
                      errors.empresa
                        ? "border-brand-red/60 focus:border-brand-red"
                        : "border-line focus:border-brand-yellow/60",
                    )}
                    placeholder="Nombre de la empresa"
                  />
                  {errors.empresa ? (
                    <p id="error-empresa" role="alert" className="mt-1.5 text-xs text-brand-red">
                      {errors.empresa}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-medium text-white/75">
                    Email <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={onChange("email")}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    className={cn(
                      inputBase,
                      errors.email
                        ? "border-brand-red/60 focus:border-brand-red"
                        : "border-line focus:border-brand-yellow/60",
                    )}
                    placeholder="nombre@empresa.com"
                  />
                  {errors.email ? (
                    <p id="error-email" role="alert" className="mt-1.5 text-xs text-brand-red">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="telefono" className="mb-2 block text-xs font-medium text-white/75">
                    Teléfono
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.telefono}
                    onChange={onChange("telefono")}
                    aria-invalid={errors.telefono ? true : undefined}
                    aria-describedby={errors.telefono ? "error-telefono" : undefined}
                    className={cn(
                      inputBase,
                      errors.telefono
                        ? "border-brand-red/60 focus:border-brand-red"
                        : "border-line focus:border-brand-yellow/60",
                    )}
                    placeholder="+54 11 0000 0000"
                  />
                  {errors.telefono ? (
                    <p id="error-telefono" role="alert" className="mt-1.5 text-xs text-brand-red">
                      {errors.telefono}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="servicio" className="mb-2 block text-xs font-medium text-white/75">
                  Servicio de interés <span className="text-brand-orange">*</span>
                </label>
                <div className="relative">
                  <select
                    id="servicio"
                    name="servicio"
                    value={values.servicio}
                    onChange={onChange("servicio")}
                    aria-invalid={errors.servicio ? true : undefined}
                    aria-describedby={errors.servicio ? "error-servicio" : undefined}
                    className={cn(
                      inputBase,
                      "appearance-none pr-10",
                      values.servicio ? "text-paper" : "text-white/40",
                      errors.servicio
                        ? "border-brand-red/60 focus:border-brand-red"
                        : "border-line focus:border-brand-yellow/60",
                    )}
                  >
                    <option value="" disabled>
                      Elegí una opción
                    </option>
                    {servicioOptions.map((option) => (
                      <option key={option.value} value={option.value} className="bg-void text-paper">
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-dim"
                    aria-hidden="true"
                  />
                </div>
                {errors.servicio ? (
                  <p id="error-servicio" role="alert" className="mt-1.5 text-xs text-brand-red">
                    {errors.servicio}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="mensaje" className="mb-2 block text-xs font-medium text-white/75">
                  Descripción del proyecto <span className="text-brand-orange">*</span>
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  value={values.mensaje}
                  onChange={onChange("mensaje")}
                  aria-invalid={errors.mensaje ? true : undefined}
                  aria-describedby={errors.mensaje ? "error-mensaje" : "ayuda-mensaje"}
                  className={cn(
                    inputBase,
                    "resize-y",
                    errors.mensaje
                      ? "border-brand-red/60 focus:border-brand-red"
                      : "border-line focus:border-brand-yellow/60",
                  )}
                  placeholder="Contanos qué necesitás, qué tenés hoy y qué te gustaría lograr."
                />
                <div className="mt-1.5 flex items-start justify-between gap-4">
                  {errors.mensaje ? (
                    <p id="error-mensaje" role="alert" className="text-xs text-brand-red">
                      {errors.mensaje}
                    </p>
                  ) : (
                    <p id="ayuda-mensaje" className="text-xs text-dim">
                      Mínimo 20 caracteres.
                    </p>
                  )}
                  <span className="shrink-0 font-mono text-[10px] text-dim">
                    {values.mensaje.length}/2000
                  </span>
                </div>
              </div>

              <div>
                <label className="flex items-start gap-3 text-xs leading-relaxed text-muted">
                  <input
                    type="checkbox"
                    name="acepta"
                    checked={values.acepta}
                    onChange={(event) => setField("acepta", event.target.checked)}
                    aria-invalid={errors.acepta ? true : undefined}
                    aria-describedby={errors.acepta ? "error-acepta" : undefined}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#e6c64c]"
                  />
                  <span>
                    Acepto la{" "}
                    <Link href="/privacidad" className="text-brand-yellow underline-offset-2 hover:underline">
                      política de privacidad
                    </Link>{" "}
                    y el tratamiento de mis datos para responder esta consulta.
                  </span>
                </label>
                {errors.acepta ? (
                  <p id="error-acepta" role="alert" className="mt-1.5 text-xs text-brand-red">
                    {errors.acepta}
                  </p>
                ) : null}
              </div>

              <div hidden>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              <div aria-live="polite" aria-atomic="true" className="min-h-0">
                {message ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-brand-red/30 bg-brand-red/[0.08] px-4 py-3 text-xs leading-relaxed text-white/80"
                  >
                    <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                    <div>
                      {message}
                      {whatsapp && status === "error" ? (
                        <>
                          {" "}
                          También podés escribirnos por{" "}
                          <a
                            href={whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand-yellow underline-offset-2 hover:underline"
                          >
                            WhatsApp
                          </a>
                          .
                        </>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="group relative mt-1 inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-brand px-6 py-4 text-sm font-semibold text-ink transition-[transform,filter,box-shadow] duration-300 [transition-timing-function:var(--ease-brand)] hover:brightness-110 hover:shadow-[0_18px_45px_-18px_rgba(229,139,53,0.75)] disabled:cursor-wait disabled:opacity-80"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Enviando consulta…
                  </>
                ) : (
                  <>
                    Enviar consulta
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>

              <p className="text-center text-[11px] leading-relaxed text-dim">
                Tus datos se guardan en nuestro sistema y no se comparten con terceros.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
