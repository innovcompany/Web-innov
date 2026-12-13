import { NextResponse } from "next/server";

import { crearConsentimiento } from "@/lib/consultas/consentimiento";
import { hashIp, crearConsulta } from "@/lib/consultas/store";
import { parseConsulta } from "@/lib/consultas/validation";
import { enviarAvisoAdministrativo } from "@/lib/email/notifications";
import { cloudflareRateLimit, rateLimit } from "@/lib/rate-limit";
import { getClientIp, isAllowedOrigin } from "@/lib/request-security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clean(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ")
    .trim();
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json(
      { ok: false, message: "Formato de envío no soportado." },
      { status: 415 },
    );
  }

  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { ok: false, message: "Origen no permitido." },
      { status: 403 },
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "No pudimos leer la consulta." },
      { status: 400 },
    );
  }

  const parsed = parseConsulta(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Revisá los campos marcados antes de enviar.",
        fieldErrors: parsed.errors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot y tiempo mínimo de completado (protección básica antispam).
  if (data.website) {
    return NextResponse.json(
      { ok: false, message: "No pudimos validar el envío." },
      { status: 400 },
    );
  }

  if (typeof data.elapsedMs !== "number" || data.elapsedMs < 2500) {
    return NextResponse.json(
      { ok: false, message: "El envío se procesó demasiado rápido. Intentá nuevamente." },
      { status: 400 },
    );
  }

  const ip = getClientIp(request.headers);
  const edgeLimited = await cloudflareRateLimit(
    `contacto:${ip ?? "anonimo"}`,
    "form",
  );
  if (!edgeLimited) {
    return NextResponse.json(
      {
        ok: false,
        message: "Recibimos varias consultas desde esta conexión. Esperá un minuto antes de volver a enviar.",
      },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  const limited = rateLimit(`contacto:${ip ?? "anonimo"}`, 5, 10 * 60 * 1000);

  if (!limited.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: "Recibimos varias consultas desde esta conexión. Esperá unos minutos o escribinos por otro canal.",
      },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } },
    );
  }

  const emailLimited = rateLimit(`contacto-email:${data.email.toLowerCase()}`, 3, 60 * 60 * 1000);

  if (!emailLimited.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: "Ya recibimos una consulta con este email. Si necesitás agregar algo, respondé al correo de contacto.",
      },
      { status: 429 },
    );
  }

  try {
    const consulta = await crearConsulta(
      {
        nombre: clean(data.nombre),
        empresa: data.empresa ? clean(data.empresa) : undefined,
        email: data.email.toLowerCase(),
        telefono: data.telefono ? clean(data.telefono) : undefined,
        servicio: data.servicio,
        mensaje: clean(data.mensaje),
        consentimiento: crearConsentimiento(),
        atribucion: data.atribucion,
        idempotencyKey: data.idempotencyKey,
      },
      {
        userAgent: request.headers.get("user-agent")?.slice(0, 300) ?? undefined,
        ipHash: hashIp(ip),
        referer: request.headers.get("referer")?.slice(0, 300) ?? undefined,
      },
    );

    try {
      await enviarAvisoAdministrativo({
        kind: "consulta",
        id: consulta.id,
        nombre: consulta.nombre,
        email: consulta.email,
        servicio: consulta.servicio,
      });
    } catch (notificationError) {
      console.error(
        "[contacto] La consulta se guardó, pero no se pudo enviar el aviso.",
        notificationError,
      );
    }

    return NextResponse.json(
      { ok: true, id: consulta.id },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[contacto] Error al guardar la consulta:", error);

    return NextResponse.json(
      {
        ok: false,
        message:
          "No pudimos guardar la consulta. Intentá nuevamente en unos minutos.",
      },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
