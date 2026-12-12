import "server-only";

import { isConsulta, isRecord } from "@/lib/consultas/guards";
import { generarId } from "@/lib/consultas/identificadores";
import { supabaseRpc } from "@/lib/consultas/supabase-client";
import type {
  Consulta,
  EstadoConsulta,
  NuevaConsulta,
} from "@/lib/consultas/tipos";

function requireConsulta(value: unknown): Consulta {
  if (!isConsulta(value)) {
    throw new Error("Supabase devolvió una consulta inválida.");
  }
  return value;
}

export async function crearConsulta(
  input: NuevaConsulta,
  meta: Consulta["meta"] = {},
): Promise<Consulta> {
  const value = await supabaseRpc<unknown>("crear_consulta", {
    p_id: generarId(),
    p_nombre: input.nombre,
    p_email: input.email,
    p_whatsapp: input.telefono ?? null,
    p_empresa: input.empresa ?? null,
    p_servicio: input.servicio,
    p_mensaje: input.mensaje,
    p_estado: "nueva",
    p_idempotency_key: input.idempotencyKey ?? null,
    p_consentimiento: input.consentimiento ?? null,
    p_atribucion: input.atribucion ?? null,
    p_meta: meta,
  });

  return requireConsulta(value);
}

export async function listarConsultas(filtros?: {
  estado?: EstadoConsulta;
  q?: string;
}): Promise<Consulta[]> {
  const value = await supabaseRpc<unknown>("listar_consultas", {
    p_estado: filtros?.estado ?? null,
    p_q: filtros?.q?.trim() || null,
  });

  if (!Array.isArray(value) || !value.every(isConsulta)) {
    throw new Error("Supabase devolvió una lista inválida.");
  }

  return value;
}

export async function obtenerConsulta(id: string): Promise<Consulta | null> {
  const value = await supabaseRpc<unknown>("obtener_consulta", { p_id: id });
  if (value === null) return null;
  return requireConsulta(value);
}

export async function actualizarEstado(
  id: string,
  estado: EstadoConsulta,
): Promise<Consulta | null> {
  const value = await supabaseRpc<unknown>("actualizar_estado", {
    p_id: id,
    p_estado: estado,
  });

  if (value === null) return null;
  return requireConsulta(value);
}

export async function eliminarConsulta(id: string): Promise<boolean> {
  const value = await supabaseRpc<unknown>("eliminar_consulta", { p_id: id });
  if (typeof value !== "boolean") {
    throw new Error("Supabase devolvió una respuesta inválida.");
  }
  return value;
}

export async function contarPorEstado(): Promise<Record<EstadoConsulta, number>> {
  const value = await supabaseRpc<unknown>("contar_por_estado", {});
  if (
    !isRecord(value) ||
    typeof value.nueva !== "number" ||
    typeof value["en-proceso"] !== "number" ||
    typeof value.finalizada !== "number"
  ) {
    throw new Error("Supabase devolvió conteos inválidos.");
  }

  return {
    nueva: value.nueva,
    "en-proceso": value["en-proceso"],
    finalizada: value.finalizada,
  };
}
