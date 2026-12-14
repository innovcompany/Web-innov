export const estadosPostulacion = [
  "nueva",
  "en-revision",
  "contactado",
  "cerrada",
] as const;

export type EstadoPostulacion = (typeof estadosPostulacion)[number];

export type Postulacion = {
  id: string;
  nombre: string;
  email: string;
  telefono: string | null;
  area: string;
  mensaje: string | null;
  cvPath: string;
  cvFileName: string;
  cvSize: number;
  locale: "es" | "en" | "pt";
  estado: EstadoPostulacion;
  privacidadVersion: string;
  aceptadoEn: string;
  creadoEn: string;
  actualizadoEn: string;
  venceEn: string;
};

export const estadoPostulacionLabels: Record<EstadoPostulacion, string> = {
  nueva: "Nueva",
  "en-revision": "En revisión",
  contactado: "Contactado",
  cerrada: "Cerrada",
};

export function isEstadoPostulacion(value: unknown): value is EstadoPostulacion {
  return estadosPostulacion.some((estado) => estado === value);
}
