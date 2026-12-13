import {
  isEstadoConsulta,
  type AtribucionConsulta,
  type Consentimiento,
  type Consulta,
} from "@/lib/consultas/tipos";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function isConsentimiento(value: unknown): value is Consentimiento {
  if (!isRecord(value)) return false;

  return (
    value.aceptado === true &&
    typeof value.aceptadoEn === "string" &&
    typeof value.versionPolitica === "string" &&
    typeof value.referenciaPolitica === "string"
  );
}

export function isAtribucion(value: unknown): value is AtribucionConsulta {
  if (!isRecord(value)) return false;

  const optionalString = (key: string) =>
    value[key] === undefined ||
    value[key] === null ||
    typeof value[key] === "string";

  return (
    optionalString("urlOrigen") &&
    optionalString("paginaEntrada") &&
    optionalString("utmSource") &&
    optionalString("utmMedium") &&
    optionalString("utmCampaign") &&
    optionalString("utmContent") &&
    optionalString("utmTerm") &&
    (value.canalContacto === undefined || value.canalContacto === "formulario")
  );
}

function isMeta(value: unknown): value is Consulta["meta"] {
  if (!isRecord(value)) return false;

  return (
    (value.userAgent === undefined || typeof value.userAgent === "string") &&
    (value.ipHash === undefined || typeof value.ipHash === "string") &&
    (value.referer === undefined || typeof value.referer === "string")
  );
}

export function isConsulta(value: unknown): value is Consulta {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    typeof value.creadaEn === "string" &&
    typeof value.actualizadaEn === "string" &&
    isEstadoConsulta(value.estado) &&
    typeof value.nombre === "string" &&
    (value.empresa === null || typeof value.empresa === "string") &&
    typeof value.email === "string" &&
    (value.telefono === null || typeof value.telefono === "string") &&
    typeof value.servicio === "string" &&
    typeof value.mensaje === "string" &&
    isMeta(value.meta) &&
    (value.consentimiento == null ||
      isConsentimiento(value.consentimiento)) &&
    (value.atribucion == null || isAtribucion(value.atribucion)) &&
    (value.idempotencyKey === undefined ||
      typeof value.idempotencyKey === "string")
  );
}
