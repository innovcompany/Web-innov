export const estadosConsulta = ["nueva", "en-proceso", "finalizada"] as const;

export type EstadoConsulta = (typeof estadosConsulta)[number];

export const estadoLabels: Record<EstadoConsulta, string> = {
  nueva: "Nueva",
  "en-proceso": "En proceso",
  finalizada: "Finalizada",
};

export const estadoDescriptions: Record<EstadoConsulta, string> = {
  nueva: "Ingresó y todavía no fue revisada.",
  "en-proceso": "Está siendo atendida por el equipo.",
  finalizada: "Ya fue respondida o cerrada.",
};

export type Consentimiento = {
  aceptado: true;
  aceptadoEn: string;
  versionPolitica: string;
  referenciaPolitica: string;
};

export type AtribucionConsulta = {
  urlOrigen?: string | null;
  paginaEntrada?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  utmTerm?: string | null;
  canalContacto?: "formulario" | null;
};

export type Consulta = {
  id: string;
  creadaEn: string;
  actualizadaEn: string;
  estado: EstadoConsulta;
  nombre: string;
  empresa: string | null;
  email: string;
  telefono: string | null;
  servicio: string;
  mensaje: string;
  consentimiento?: Consentimiento | null;
  atribucion?: AtribucionConsulta | null;
  idempotencyKey?: string;
  meta: {
    userAgent?: string;
    ipHash?: string;
    referer?: string;
  };
};

export type NuevaConsulta = {
  nombre: string;
  empresa?: string;
  email: string;
  telefono?: string;
  servicio: string;
  mensaje: string;
  consentimiento?: Consentimiento;
  atribucion?: AtribucionConsulta;
  idempotencyKey?: string;
};

export function isEstadoConsulta(value: unknown): value is EstadoConsulta {
  return (
    typeof value === "string" &&
    (estadosConsulta as readonly string[]).includes(value)
  );
}
