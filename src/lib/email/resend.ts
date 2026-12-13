export type AvisoAdministrativo =
  | {
      kind: "consulta";
      id: string;
      nombre: string;
      email: string;
      servicio: string;
    }
  | {
      kind: "postulacion";
      id: string;
      nombre: string;
      email: string;
      area: string;
    };

type ResendConfiguration = {
  apiKey?: string;
  recipient?: string;
  sender?: string;
  siteUrl?: string;
};

const RESEND_API_URL = "https://api.resend.com/emails";
const NOTIFICATION_TIMEOUT_MS = 8_000;

function getPanelUrl(
  aviso: AvisoAdministrativo,
  rawSiteUrl: string,
): string {
  const siteUrl = new URL(rawSiteUrl);
  if (
    (siteUrl.protocol !== "https:" && siteUrl.protocol !== "http:") ||
    siteUrl.pathname !== "/" ||
    siteUrl.search ||
    siteUrl.hash
  ) {
    throw new Error("NEXT_PUBLIC_SITE_URL no es una URL de sitio válida.");
  }

  const path =
    aviso.kind === "consulta"
      ? `/admin/consultas/${encodeURIComponent(aviso.id)}`
      : `/admin/postulaciones/${encodeURIComponent(aviso.id)}`;

  return new URL(path, siteUrl).toString();
}

export async function enviarAvisoResend(
  aviso: AvisoAdministrativo,
  configuration: ResendConfiguration,
): Promise<void> {
  const apiKey = configuration.apiKey?.trim();
  const recipient = configuration.recipient?.trim();
  const sender = configuration.sender?.trim();
  const siteUrl = configuration.siteUrl?.trim();
  const missing: string[] = [];

  if (!apiKey) missing.push("RESEND_API_KEY");
  if (!recipient) missing.push("CONTACT_TO_EMAIL");
  if (!sender) missing.push("CONTACT_FROM_EMAIL");
  if (!siteUrl) missing.push("NEXT_PUBLIC_SITE_URL");

  if (!apiKey || !recipient || !sender || !siteUrl) {
    throw new Error(`Falta configurar: ${missing.join(", ")}.`);
  }

  const isContact = aviso.kind === "consulta";
  const subject = isContact
    ? "[INNOV] Nueva consulta desde el sitio"
    : "[INNOV] Nueva postulación desde el sitio";
  const details = isContact
    ? `Servicio: ${aviso.servicio}`
    : `Área: ${aviso.area}`;
  const panelUrl = getPanelUrl(aviso, siteUrl);
  const text = [
    isContact ? "Llegó una nueva consulta." : "Llegó una nueva postulación.",
    "",
    `Nombre: ${aviso.nombre}`,
    `Email: ${aviso.email}`,
    details,
    "",
    `Abrir en el panel: ${panelUrl}`,
  ].join("\n");

  const response = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `innov-notification/${aviso.kind}/${aviso.id}`,
    },
    body: JSON.stringify({
      from: sender,
      to: [recipient],
      subject,
      text,
    }),
    signal: AbortSignal.timeout(NOTIFICATION_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Resend rechazó el aviso (HTTP ${response.status}).`);
  }
}
