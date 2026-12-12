"use client";

import { FileText, Send } from "lucide-react";
import { FormEvent, useState } from "react";

import { contact } from "@/content/site";

type FormStatus = {
  type: "idle" | "error" | "success";
  message: string;
};

export function CareerForm() {
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState<FormStatus>({
    type: "idle",
    message: "",
  });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ type: "idle", message: "" });

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const area = String(data.get("area") ?? "").trim();
    const question = String(data.get("question") ?? "").trim();
    const cv = data.get("cv");

    if (!name || !email || !area || !question) {
      setStatus({
        type: "error",
        message: "Completá los campos obligatorios.",
      });
      return;
    }

    if (!(cv instanceof File) || cv.size === 0) {
      setStatus({
        type: "error",
        message: "Seleccioná tu currículum antes de enviar.",
      });
      return;
    }

    if (cv.size > 10 * 1024 * 1024) {
      setStatus({
        type: "error",
        message: "El currículum debe pesar 10 MB o menos.",
      });
      return;
    }

    const message = [
      "Hola INNOV, quiero postularme.",
      "",
      `Nombre: ${name}`,
      `Email: ${email}`,
      phone ? `Teléfono: ${phone}` : "",
      `Área de interés: ${area}`,
      `Currículum seleccionado: ${cv.name}`,
      "",
      `Pregunta o comentario: ${question}`,
      "",
      "Adjunto mi currículum en este chat.",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = contact.whatsapp
      ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`
      : null;
    const mailtoUrl = contact.email
      ? `mailto:${contact.email}?subject=${encodeURIComponent(
          "Postulación - Trabajá con nosotros",
        )}&body=${encodeURIComponent(message)}`
      : null;
    const href = whatsappUrl ?? mailtoUrl;

    if (!href) {
      setStatus({
        type: "error",
        message: "No hay un canal de contacto disponible.",
      });
      return;
    }

    window.open(href, "_blank", "noopener,noreferrer");
    setStatus({
      type: "success",
      message:
        "Se abrió el contacto. Adjuntá el currículum seleccionado en el chat.",
    });
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-line bg-white/[0.025] p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="mono-label">Postulación</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-paper">
            Contanos sobre vos
          </h2>
        </div>
        <FileText className="h-6 w-6 text-brand-yellow" aria-hidden="true" />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-paper">
          Nombre y apellido *
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            className="h-12 rounded-xl border border-line bg-black/40 px-4 text-sm text-paper outline-none transition-colors placeholder:text-dim focus:border-brand-yellow"
            placeholder="Tu nombre"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-paper">
          Email *
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="h-12 rounded-xl border border-line bg-black/40 px-4 text-sm text-paper outline-none transition-colors placeholder:text-dim focus:border-brand-yellow"
            placeholder="nombre@email.com"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-paper">
          Teléfono
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className="h-12 rounded-xl border border-line bg-black/40 px-4 text-sm text-paper outline-none transition-colors placeholder:text-dim focus:border-brand-yellow"
            placeholder="+54..."
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-paper">
          Área de interés *
          <select
            name="area"
            required
            defaultValue=""
            className="h-12 rounded-xl border border-line bg-black/40 px-4 text-sm text-paper outline-none transition-colors focus:border-brand-yellow"
          >
            <option value="" disabled>
              Elegí un área
            </option>
            <option value="Desarrollo">Desarrollo</option>
            <option value="Diseño">Diseño</option>
            <option value="Producto">Producto</option>
            <option value="Ventas y clientes">Ventas y clientes</option>
            <option value="Administración">Administración</option>
            <option value="Otra">Otra</option>
          </select>
        </label>
      </div>

      <label className="mt-5 flex flex-col gap-2 text-sm text-paper">
        Currículum *
        <input
          name="cv"
          type="file"
          required
          accept=".pdf,.doc,.docx"
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
          className="block w-full rounded-xl border border-line bg-black/40 px-4 py-3 text-sm text-muted file:mr-4 file:rounded-full file:border-0 file:bg-gradient-brand file:px-4 file:py-2 file:text-xs file:font-semibold file:text-ink"
        />
        <span className="text-xs leading-relaxed text-dim">
          PDF, DOC o DOCX. Máximo 10 MB. El archivo se adjunta manualmente en
          el chat que se abre al enviar.
        </span>
      </label>

      {fileName ? (
        <p className="mt-3 text-xs text-brand-yellow">Archivo seleccionado: {fileName}</p>
      ) : null}

      <label className="mt-5 flex flex-col gap-2 text-sm text-paper">
        Pregunta o comentario *
        <textarea
          name="question"
          required
          rows={5}
          className="rounded-xl border border-line bg-black/40 px-4 py-3 text-sm leading-relaxed text-paper outline-none transition-colors placeholder:text-dim focus:border-brand-yellow"
          placeholder="Contanos qué buscás, qué preguntas tenés o qué tipo de proyecto te interesa."
        />
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
      >
        Enviar postulación
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>

      {status.message ? (
        <p
          role="status"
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
