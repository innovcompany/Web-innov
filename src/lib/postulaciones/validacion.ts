import { z } from "zod";

import { getAreasPostulacion } from "@/content/carreras";
import type { Locale } from "@/lib/i18n";
export { validarCv } from "@/lib/postulaciones/cv";

const postulacionSchema = z.object({
  nombre: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  telefono: z.string().trim().max(40),
  area: z.string().trim().min(2).max(120),
  mensaje: z.string().trim().max(2000),
  locale: z.enum(["es", "en", "pt"]),
  consentimiento: z.literal("true"),
  website: z.string().max(0),
});

export type PostulacionValidada = {
  nombre: string;
  email: string;
  telefono?: string;
  area: string;
  mensaje?: string;
  locale: Locale;
};

function getTextField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}
export function validarDatosPostulacion(
  formData: FormData,
):
  | { success: true; data: PostulacionValidada }
  | { success: false; locale: Locale } {
  const raw = {
    nombre: getTextField(formData, "name"),
    email: getTextField(formData, "email"),
    telefono: getTextField(formData, "phone"),
    area: getTextField(formData, "area"),
    mensaje: getTextField(formData, "question"),
    locale: getTextField(formData, "locale"),
    consentimiento: getTextField(formData, "privacyAccepted"),
    website: getTextField(formData, "website"),
  };
  const locale: Locale =
    raw.locale === "en" || raw.locale === "pt" ? raw.locale : "es";
  const parsed = postulacionSchema.safeParse(raw);

  if (!parsed.success) return { success: false, locale };

  const validArea = getAreasPostulacion(parsed.data.locale).some(
    (area) => area.value === parsed.data.area,
  );
  if (!validArea) return { success: false, locale };

  return {
    success: true,
    data: {
      nombre: parsed.data.nombre.replace(/[\u0000-\u001f\u007f]/g, " "),
      email: parsed.data.email.toLowerCase(),
      telefono: parsed.data.telefono
        ? parsed.data.telefono.replace(/[\u0000-\u001f\u007f]/g, " ")
        : undefined,
      area: parsed.data.area.replace(/[\u0000-\u001f\u007f]/g, " "),
      mensaje: parsed.data.mensaje
        ? parsed.data.mensaje.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ")
        : undefined,
      locale: parsed.data.locale,
    },
  };
}
