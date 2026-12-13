import "server-only";

import { isRecord } from "@/lib/consultas/guards";
import {
  getSupabaseConfig,
  supabaseApiRequest,
  type SupabaseEnvironment,
} from "@/lib/consultas/supabase-client";

export const POSTULACIONES_CV_BUCKET = "postulaciones-cv";

function validarRutaCv(path: string): void {
  if (!/^[0-9a-f-]{36}\.(pdf|docx)$/.test(path)) {
    throw new Error("La ruta del CV no es válida.");
  }
}

export async function subirCv(
  path: string,
  file: File,
  contentType: string,
): Promise<void> {
  validarRutaCv(path);
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");

  await supabaseApiRequest(
    `/storage/v1/object/${POSTULACIONES_CV_BUCKET}/${encodedPath}`,
    {
      method: "POST",
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "max-age=0",
        "x-upsert": "false",
      },
      body: file,
    },
    { operation: "subir CV", timeoutMs: 30_000 },
  );
}

export async function eliminarCv(
  path: string,
  environment?: SupabaseEnvironment,
): Promise<void> {
  validarRutaCv(path);

  await supabaseApiRequest(
    `/storage/v1/object/${POSTULACIONES_CV_BUCKET}`,
    {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prefixes: [path] }),
    },
    {
      operation: "eliminar CV",
      environment,
      timeoutMs: 30_000,
    },
  );
}

export async function crearUrlDescargaCv(
  path: string,
  environment?: SupabaseEnvironment,
): Promise<string> {
  validarRutaCv(path);
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const config = getSupabaseConfig(environment);
  const response = await supabaseApiRequest(
    `/storage/v1/object/sign/${POSTULACIONES_CV_BUCKET}/${encodedPath}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ expiresIn: 60, download: true }),
    },
    { operation: "crear enlace de descarga", environment },
  );

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("Supabase devolvió un enlace de descarga inválido.");
  }

  if (!isRecord(result) || typeof result.signedURL !== "string") {
    throw new Error("Supabase devolvió un enlace de descarga inválido.");
  }

  const signedUrl = new URL(result.signedURL, config.url);
  if (signedUrl.origin !== config.url) {
    throw new Error("Supabase devolvió un origen de descarga inválido.");
  }

  return signedUrl.toString();
}
