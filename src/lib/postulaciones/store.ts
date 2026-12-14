import "server-only";

import { isRecord } from "@/lib/consultas/guards";
import { supabaseRpc, type SupabaseEnvironment } from "@/lib/consultas/supabase-client";
import {
  isPostulacion,
  isPostulacionVencida,
} from "@/lib/postulaciones/guards";
import type {
  EstadoPostulacion,
  Postulacion,
} from "@/lib/postulaciones/tipos";

export type NuevaPostulacion = {
  id: string;
  nombre: string;
  email: string;
  telefono?: string;
  area: string;
  mensaje?: string;
  cvPath: string;
  cvFileName: string;
  cvSize: number;
  locale: "es" | "en" | "pt";
  privacidadVersion: string;
};

function requirePostulacion(value: unknown): Postulacion {
  if (!isPostulacion(value)) {
    throw new Error("Supabase devolvió una postulación inválida.");
  }
  return value;
}

export async function crearPostulacion(
  input: NuevaPostulacion,
): Promise<Postulacion> {
  const value = await supabaseRpc<unknown>("crear_postulacion", {
    p_id: input.id,
    p_nombre: input.nombre,
    p_email: input.email,
    p_telefono: input.telefono ?? null,
    p_area: input.area,
    p_mensaje: input.mensaje ?? null,
    p_cv_path: input.cvPath,
    p_cv_file_name: input.cvFileName,
    p_cv_size: input.cvSize,
    p_locale: input.locale,
    p_privacidad_version: input.privacidadVersion,
    p_acepta_privacidad: true,
  });

  return requirePostulacion(value);
}

export async function listarPostulaciones(options?: {
  estado?: EstadoPostulacion;
  q?: string;
}): Promise<Postulacion[]> {
  const value = await supabaseRpc<unknown>("listar_postulaciones", {
    p_estado: options?.estado ?? null,
    p_q: options?.q?.trim() || null,
    p_limit: 200,
  });

  if (!Array.isArray(value) || !value.every(isPostulacion)) {
    throw new Error("Supabase devolvió una lista de postulaciones inválida.");
  }

  return value;
}

export async function obtenerPostulacion(id: string): Promise<Postulacion | null> {
  const value = await supabaseRpc<unknown>("obtener_postulacion", { p_id: id });
  if (value === null) return null;
  return requirePostulacion(value);
}

export async function contarPostulacionesPorEstado(): Promise<
  Record<EstadoPostulacion, number>
> {
  const value = await supabaseRpc<unknown>("contar_postulaciones_por_estado", {});
  if (
    !isRecord(value) ||
    typeof value.nueva !== "number" ||
    typeof value["en-revision"] !== "number" ||
    typeof value.contactado !== "number" ||
    typeof value.cerrada !== "number"
  ) {
    throw new Error("Supabase devolvió conteos de postulaciones inválidos.");
  }

  return {
    nueva: value.nueva,
    "en-revision": value["en-revision"],
    contactado: value.contactado,
    cerrada: value.cerrada,
  };
}

export async function actualizarEstadoPostulacion(
  id: string,
  estado: EstadoPostulacion,
): Promise<Postulacion | null> {
  const value = await supabaseRpc<unknown>("actualizar_estado_postulacion", {
    p_id: id,
    p_estado: estado,
  });

  if (value === null) return null;
  return requirePostulacion(value);
}

export async function eliminarPostulacion(id: string): Promise<string | null> {
  const value = await supabaseRpc<unknown>("eliminar_postulacion", {
    p_id: id,
  });
  if (value !== null && typeof value !== "string") {
    throw new Error("Supabase devolvió una ruta de CV inválida.");
  }
  return value;
}

export async function listarPostulacionesVencidas(
  environment: SupabaseEnvironment,
): Promise<Array<{ id: string; cvPath: string }>> {
  const value = await supabaseRpc<unknown>(
    "listar_postulaciones_vencidas",
    { p_limit: 100 },
    environment,
  );

  if (!Array.isArray(value) || !value.every(isPostulacionVencida)) {
    throw new Error("Supabase devolvió postulaciones vencidas inválidas.");
  }

  return value;
}

export async function eliminarPostulacionVencida(
  id: string,
  environment: SupabaseEnvironment,
): Promise<string | null> {
  const value = await supabaseRpc<unknown>(
    "eliminar_postulacion",
    { p_id: id },
    environment,
  );
  if (value !== null && typeof value !== "string") {
    throw new Error("Supabase devolvió una ruta de CV inválida.");
  }
  return value;
}
