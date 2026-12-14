"use client";

import { FileText, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";

import { getAreasPostulacion } from "@/content/carreras";
import { localeHref, type Locale } from "@/lib/i18n";
import { MAX_CV_SIZE } from "@/lib/postulaciones/constantes";

type FormStatus = {
  type: "idle" | "error" | "success";
  message: string;
};

const copy = {
  es: {
    eyebrow: "Postulación",
    title: "Contanos sobre vos",
    name: "Nombre y apellido *",
    namePlaceholder: "Tu nombre",
    email: "Email *",
    emailPlaceholder: "nombre@email.com",
    phone: "Teléfono",
    phonePlaceholder: "+54...",
    area: "Área de interés *",
    areaPlaceholder: "Elegí un área",
    cv: "Currículum *",
    cvHelp:
      "PDF o DOCX. Máximo 10 MB. Tu archivo se almacena de forma privada y sólo lo consulta el equipo autorizado.",
    selected: "Archivo seleccionado:",
    question: "Pregunta o comentario",
    questionPlaceholder:
      "Contanos qué buscás, qué preguntas tenés o qué tipo de proyecto te interesa.",
    privacy:
      "Acepto la política de privacidad y el almacenamiento de mis datos y currículum durante un máximo de 12 meses para evaluar mi postulación.",
    privacyLink: "Leer política",
    submit: "Enviar postulación",
    submitting: "Enviando...",
    errors: {
      required: "Completá los campos obligatorios.",
      cvRequired: "Seleccioná tu currículum antes de enviar.",
      cvSize: "El currículum debe pesar 10 MB o menos.",
      cvType: "El currículum debe ser PDF o DOCX.",
      privacy: "Aceptá la política de privacidad para continuar.",
      submit: "No pudimos enviar tu postulación. Intentá nuevamente.",
    },
    success:
      "Recibimos tu postulación. El equipo autorizado podrá revisar tus datos y currículum.",
  },
  en: {
    eyebrow: "Application",
    title: "Tell us about you",
    name: "Full name *",
    namePlaceholder: "Your name",
    email: "Email *",
    emailPlaceholder: "name@email.com",
    phone: "Phone",
    phonePlaceholder: "+1...",
    area: "Area of interest *",
    areaPlaceholder: "Choose an area",
    cv: "CV *",
    cvHelp:
      "PDF or DOCX. Maximum 10 MB. Your file is stored privately and only reviewed by authorized team members.",
    selected: "Selected file:",
    question: "Question or comment",
    questionPlaceholder:
      "Tell us what you're looking for, what questions you have or what kind of project interests you.",
    privacy:
      "I agree to the privacy policy and the storage of my details and CV for up to 12 months so we can review my application.",
    privacyLink: "Read policy",
    submit: "Send application",
    submitting: "Sending...",
    errors: {
      required: "Complete the required fields.",
      cvRequired: "Select your CV before sending.",
      cvSize: "Your CV must be 10 MB or less.",
      cvType: "Your CV must be a PDF or DOCX file.",
      privacy: "Accept the privacy policy to continue.",
      submit: "We could not send your application. Please try again.",
    },
    success:
      "We received your application. Authorized team members can now review your details and CV.",
  },
  pt: {
    eyebrow: "Candidatura",
    title: "Conte-nos sobre você",
    name: "Nome completo *",
    namePlaceholder: "Seu nome",
    email: "E-mail *",
    emailPlaceholder: "nome@email.com",
    phone: "Telefone",
    phonePlaceholder: "+55...",
    area: "Vaga de interesse *",
    areaPlaceholder: "Escolha uma vaga",
    cv: "Currículo *",
    cvHelp:
      "PDF ou DOCX. Máximo de 10 MB. Seu arquivo é armazenado com segurança e acessado somente pela equipe autorizada.",
    selected: "Arquivo selecionado:",
    question: "Pergunta ou comentário",
    questionPlaceholder:
      "Conte-nos o que você está buscando ou quais dúvidas tem sobre a vaga.",
    privacy:
      "Aceito a política de privacidade e o armazenamento dos meus dados e currículo por até 12 meses para avaliar minha candidatura.",
    privacyLink: "Ler política",
    submit: "Enviar candidatura",
    submitting: "Enviando...",
    errors: {
      required: "Preencha os campos obrigatórios.",
      cvRequired: "Selecione seu currículo antes de enviar.",
      cvSize: "Seu currículo deve ter no máximo 10 MB.",
      cvType: "Seu currículo deve estar em formato PDF ou DOCX.",
      privacy: "Aceite a política de privacidade para continuar.",
      submit: "Não foi possível enviar sua candidatura. Tente novamente.",
    },
    success:
      "Recebemos sua candidatura. A equipe autorizada poderá analisar seus dados e currículo.",
  },
} as const;

type CareerFormProps = {
  locale?: Locale;
};

export function CareerForm({ locale = "es" }: CareerFormProps) {
  const t = copy[locale];
  const areasPostulacion = getAreasPostulacion(locale);
  const [fileName, setFileName] = useState("");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<FormStatus>({
    type: "idle",
    message: "",
  });

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ type: "idle", message: "" });

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const area = String(data.get("area") ?? "").trim();
    const cv = data.get("cv");
    const privacyAccepted = data.get("privacyAccepted") === "true";

    if (!name || !email || !area) {
      setStatus({ type: "error", message: t.errors.required });
      return;
    }

    if (!(cv instanceof File) || cv.size === 0) {
      setStatus({ type: "error", message: t.errors.cvRequired });
      return;
    }

    if (cv.size > MAX_CV_SIZE) {
      setStatus({ type: "error", message: t.errors.cvSize });
      return;
    }

    if (!/\.(pdf|docx)$/i.test(cv.name)) {
      setStatus({ type: "error", message: t.errors.cvType });
      return;
    }

    if (!privacyAccepted) {
      setStatus({ type: "error", message: t.errors.privacy });
      return;
    }

    data.set("locale", locale);
    setPending(true);

    try {
      const response = await fetch("/api/postulaciones", {
        method: "POST",
        body: data,
      });

      if (!response.ok) {
        setStatus({ type: "error", message: t.errors.submit });
        return;
      }

      form.reset();
      setFileName("");
      setStatus({ type: "success", message: t.success });
    } catch {
      setStatus({ type: "error", message: t.errors.submit });
    } finally {
      setPending(false);
    }
  };

  return (
    <form
      action="/api/postulaciones"
      method="post"
      encType="multipart/form-data"
      onSubmit={submit}
      className="rounded-2xl border border-line bg-white/[0.025] p-6 sm:p-8"
    >
      <input type="hidden" name="locale" value={locale} />

      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="mono-label">{t.eyebrow}</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-paper">
            {t.title}
          </h2>
        </div>
        <FileText className="h-6 w-6 text-brand-yellow" aria-hidden="true" />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-paper">
          {t.name}
          <input
            name="name"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            className="h-12 rounded-xl border border-line bg-black/40 px-4 text-sm text-paper outline-none transition-colors placeholder:text-dim focus:border-brand-yellow"
            placeholder={t.namePlaceholder}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-paper">
          {t.email}
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className="h-12 rounded-xl border border-line bg-black/40 px-4 text-sm text-paper outline-none transition-colors placeholder:text-dim focus:border-brand-yellow"
            placeholder={t.emailPlaceholder}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-paper">
          {t.phone}
          <input
            name="phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            className="h-12 rounded-xl border border-line bg-black/40 px-4 text-sm text-paper outline-none transition-colors placeholder:text-dim focus:border-brand-yellow"
            placeholder={t.phonePlaceholder}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-paper">
          {t.area}
          <select
            name="area"
            required
            defaultValue=""
            className="h-12 rounded-xl border border-line bg-black/40 px-4 text-sm text-paper outline-none transition-colors focus:border-brand-yellow"
          >
            <option value="" disabled>
              {t.areaPlaceholder}
            </option>
            {areasPostulacion.map((area) => (
              <option key={area.value} value={area.value}>
                {area.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 flex flex-col gap-2 text-sm text-paper">
        {t.cv}
        <input
          name="cv"
          type="file"
          required
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
          className="block w-full rounded-xl border border-line bg-black/40 px-4 py-3 text-sm text-muted file:mr-4 file:rounded-full file:border-0 file:bg-gradient-brand file:px-4 file:py-2 file:text-xs file:font-semibold file:text-ink"
        />
        <span className="text-xs leading-relaxed text-dim">{t.cvHelp}</span>
      </label>

      {fileName ? (
        <p className="mt-3 text-xs text-brand-yellow">
          {t.selected} {fileName}
        </p>
      ) : null}

      <label className="mt-5 flex flex-col gap-2 text-sm text-paper">
        {t.question}
        <textarea
          name="question"
          rows={5}
          maxLength={2000}
          className="rounded-xl border border-line bg-black/40 px-4 py-3 text-sm leading-relaxed text-paper outline-none transition-colors placeholder:text-dim focus:border-brand-yellow"
          placeholder={t.questionPlaceholder}
        />
      </label>

      <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-muted">
        <input
          type="checkbox"
          name="privacyAccepted"
          value="true"
          required
          className="mt-0.5 h-4 w-4 shrink-0 accent-brand-yellow"
        />
        <span>
          {t.privacy}{" "}
          <Link
            href={localeHref(locale, "/privacidad")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-yellow underline underline-offset-2"
          >
            {t.privacyLink}
          </Link>
        </span>
      </label>

      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            {t.submitting}
          </>
        ) : (
          <>
            {t.submit}
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      {status.message ? (
        <p
          role={status.type === "error" ? "alert" : "status"}
          className={`mt-4 text-sm ${
            status.type === "error" ? "text-brand-red" : "text-brand-yellow"
          }`}
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
