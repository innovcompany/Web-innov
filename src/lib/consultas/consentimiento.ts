import type { Consentimiento } from "@/lib/consultas/tipos";

export const PRIVACY_POLICY_VERSION = "2026-12";
export const PRIVACY_POLICY_REFERENCE = "/privacidad";

export function crearConsentimiento(
  aceptadoEn = new Date().toISOString(),
): Consentimiento {
  return {
    aceptado: true,
    aceptadoEn,
    versionPolitica: PRIVACY_POLICY_VERSION,
    referenciaPolitica: PRIVACY_POLICY_REFERENCE,
  };
}
