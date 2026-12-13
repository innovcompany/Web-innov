import { z } from "zod";

import { getServicioOptions } from "@/content/servicios";

const servicioValues = getServicioOptions().map((option) => option.value) as [
  string,
  ...string[],
];

const optionalText = (max: number, message: string) =>
  z
    .string()
    .trim()
    .max(max, message)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined));

const optionalUtm = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined));

const atribucionSchema = z.object({
  urlOrigen: z
    .string()
    .trim()
    .max(2048)
    .refine((value) => {
      try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
      } catch {
        return false;
      }
    })
    .optional(),
  paginaEntrada: z
    .string()
    .trim()
    .max(512)
    .refine((value) => value.startsWith("/"))
    .optional(),
  utmSource: optionalUtm(200),
  utmMedium: optionalUtm(200),
  utmCampaign: optionalUtm(200),
  utmContent: optionalUtm(200),
  utmTerm: optionalUtm(200),
  canalContacto: z.literal("formulario").optional(),
});

export const consultaSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, "Ingresá tu nombre y apellido.")
    .max(80, "El nombre es demasiado largo."),
  empresa: optionalText(100, "El nombre de la empresa es demasiado largo."),
  email: z
    .string()
    .trim()
    .min(1, "Ingresá tu email.")
    .max(160, "El email es demasiado largo.")
    .email("Ingresá un email válido."),
  telefono: z
    .string()
    .trim()
    .max(40, "El teléfono es demasiado largo.")
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined))
    .refine(
      (value) => value === undefined || /^[+\d][\d\s().-]{5,}$/.test(value),
      "Ingresá un teléfono válido.",
    ),
  servicio: z.enum(servicioValues, {
    message: "Elegí el servicio que te interesa.",
  }),
  mensaje: z
    .string()
    .trim()
    .min(20, "Contanos un poco más sobre el proyecto (mínimo 20 caracteres).")
    .max(2000, "El mensaje supera los 2000 caracteres."),
  acepta: z
    .boolean()
    .refine((value) => value, "Tenés que aceptar la política de privacidad."),
  website: z.string().max(0, "No pudimos validar el envío.").optional(),
  elapsedMs: z.coerce.number().optional(),
  idempotencyKey: z
    .string()
    .trim()
    .min(16)
    .max(64)
    .regex(/^[A-Za-z0-9_-]+$/, "Clave de idempotencia inválida.")
    .optional(),
  atribucion: atribucionSchema.optional(),
});

export type ConsultaPayload = z.infer<typeof consultaSchema>;

export type ConsultaField =
  | "nombre"
  | "empresa"
  | "email"
  | "telefono"
  | "servicio"
  | "mensaje"
  | "acepta"
  | "idempotencyKey"
  | "atribucion";

export type ConsultaParseResult =
  | { success: true; data: ConsultaPayload }
  | { success: false; errors: Partial<Record<ConsultaField, string>> };

export function parseConsulta(input: unknown): ConsultaParseResult {
  const result = consultaSchema.safeParse(input);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: Partial<Record<ConsultaField, string>> = {};

  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (typeof key !== "string") continue;
    if (key in errors) continue;
    errors[key as ConsultaField] = issue.message;
  }

  return { success: false, errors };
}
