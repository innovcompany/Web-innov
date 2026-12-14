import { NextResponse } from "next/server";

import { cloudflareRateLimit, rateLimit } from "@/lib/rate-limit";
import { getClientIp, isAllowedOrigin } from "@/lib/request-security";
import {
  crearPostulacion,
  type NuevaPostulacion,
} from "@/lib/postulaciones/store";
import { eliminarCv, subirCv } from "@/lib/postulaciones/storage";
import {
  validarDatosPostulacion,
} from "@/lib/postulaciones/validacion";
import { validarCv } from "@/lib/postulaciones/cv";
import { MAX_CV_SIZE } from "@/lib/postulaciones/constantes";
import { enviarAvisoAdministrativo } from "@/lib/email/notifications";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const copy = {
  es: {
    invalid: "Revisá los datos y el formato del currículum.",
    file: "Adjuntá un archivo PDF o DOCX de hasta 10 MB.",
    rejected: "No pudimos validar el envío.",
    rateLimit: "Recibimos varias postulaciones desde esta conexión. Esperá un minuto.",
    failed: "No pudimos guardar tu postulación. Intentá nuevamente más tarde.",
  },
  en: {
    invalid: "Check your details and the CV file format.",
    file: "Attach a PDF or DOCX file up to 10 MB.",
    rejected: "We could not validate the submission.",
    rateLimit: "We received several applications from this connection. Please wait one minute.",
    failed: "We could not save your application. Please try again later.",
  },
  pt: {
    invalid: "Confira seus dados e o formato do currículo.",
    file: "Anexe um arquivo PDF ou DOCX de até 10 MB.",
    rejected: "Não foi possível validar o envio.",
    rateLimit: "Recebemos várias candidaturas desta conexão. Aguarde um minuto.",
    failed: "Não foi possível salvar sua candidatura. Tente novamente mais tarde.",
  },
} as const;

function failure(message: string, status: number) {
  return NextResponse.json(
    { ok: false, message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("multipart/form-data")) {
    return failure(copy.es.invalid, 415);
  }

  if (!isAllowedOrigin(request)) {
    return failure(copy.es.rejected, 403);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (
    Number.isFinite(contentLength) &&
    contentLength > MAX_CV_SIZE + 1024 * 1024
  ) {
    return failure(copy.es.file, 413);
  }

  const ip = getClientIp(request.headers) ?? "anonimo";
  const edgeAllowed = await cloudflareRateLimit(`postulacion:${ip}`, "form", 2);
  const localLimit = rateLimit(`postulacion:${ip}`, 3, 10 * 60 * 1000);
  if (!edgeAllowed || !localLimit.ok) {
    return NextResponse.json(
      { ok: false, message: copy.es.rateLimit },
      { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": "60" } },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return failure(copy.es.invalid, 400);
  }

  const parsed = validarDatosPostulacion(formData);
  if (!parsed.success) {
    return failure(copy[parsed.locale].invalid, 400);
  }

  const messages = copy[parsed.data.locale];
  const cv = await validarCv(formData.get("cv"));
  if (!cv) {
    return failure(messages.file, 400);
  }

  const id = crypto.randomUUID();
  const cvPath = `${id}.${cv.extension}`;
  const input: NuevaPostulacion = {
    id,
    ...parsed.data,
    cvPath,
    cvFileName: cv.fileName,
    cvSize: cv.file.size,
    privacidadVersion: "2026-12",
  };

  try {
    await subirCv(cvPath, cv.file, cv.contentType);
  } catch (error) {
    console.error("[postulaciones] No se pudo guardar el CV.", error);
    return failure(messages.failed, 500);
  }

  try {
    const application = await crearPostulacion(input);
    try {
      await enviarAvisoAdministrativo({
        kind: "postulacion",
        id: application.id,
        nombre: application.nombre,
        email: application.email,
        area: application.area,
      });
    } catch (notificationError) {
      console.error(
        "[postulaciones] La postulación se guardó, pero no se pudo enviar el aviso.",
        notificationError,
      );
    }

    return NextResponse.json(
      { ok: true, id: application.id },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[postulaciones] No se pudo guardar la postulación.", error);

    try {
      await eliminarCv(cvPath);
    } catch (cleanupError) {
      console.error(
        "[postulaciones] No se pudo limpiar el CV sin postulación.",
        cleanupError,
      );
    }

    return failure(messages.failed, 500);
  }
}
