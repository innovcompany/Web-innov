import { isRecord } from "@/lib/consultas/guards";
import {
  isEstadoPostulacion,
  type Postulacion,
} from "@/lib/postulaciones/tipos";

export function isPostulacion(value: unknown): value is Postulacion {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.nombre === "string" &&
    typeof value.email === "string" &&
    (typeof value.telefono === "string" || value.telefono === null) &&
    typeof value.area === "string" &&
    (typeof value.mensaje === "string" || value.mensaje === null) &&
    typeof value.cvPath === "string" &&
    typeof value.cvFileName === "string" &&
    typeof value.cvSize === "number" &&
    (value.locale === "es" || value.locale === "en" || value.locale === "pt") &&
    isEstadoPostulacion(value.estado) &&
    typeof value.privacidadVersion === "string" &&
    typeof value.aceptadoEn === "string" &&
    typeof value.creadoEn === "string" &&
    typeof value.actualizadoEn === "string" &&
    typeof value.venceEn === "string"
  );
}

export type PostulacionVencida = {
  id: string;
  cvPath: string;
};

export function isPostulacionVencida(
  value: unknown,
): value is PostulacionVencida {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.cvPath === "string"
  );
}
