import "server-only";

import * as jsonStore from "@/lib/consultas/json-store";
import * as postgresStore from "@/lib/consultas/postgres-store";
import { hashIp } from "@/lib/consultas/identificadores";
import type {
  Consulta,
  EstadoConsulta,
  NuevaConsulta,
} from "@/lib/consultas/tipos";

type Store = {
  crearConsulta(
    input: NuevaConsulta,
    meta?: Consulta["meta"],
  ): Promise<Consulta>;
  listarConsultas(filtros?: {
    estado?: EstadoConsulta;
    q?: string;
  }): Promise<Consulta[]>;
  obtenerConsulta(id: string): Promise<Consulta | null>;
  actualizarEstado(
    id: string,
    estado: EstadoConsulta,
  ): Promise<Consulta | null>;
  eliminarConsulta(id: string): Promise<boolean>;
  contarPorEstado(): Promise<Record<EstadoConsulta, number>>;
};

function getStore(): Store {
  const backend = process.env.CONSULTAS_STORE?.trim().toLowerCase() || "json";

  if (backend === "postgres") return postgresStore;
  if (backend === "json") return jsonStore;

  throw new Error("CONSULTAS_STORE debe ser 'json' o 'postgres'.");
}

export async function crearConsulta(
  input: NuevaConsulta,
  meta: Consulta["meta"] = {},
): Promise<Consulta> {
  return getStore().crearConsulta(input, meta);
}

export async function listarConsultas(filtros?: {
  estado?: EstadoConsulta;
  q?: string;
}): Promise<Consulta[]> {
  return getStore().listarConsultas(filtros);
}

export async function obtenerConsulta(id: string): Promise<Consulta | null> {
  return getStore().obtenerConsulta(id);
}

export async function actualizarEstado(
  id: string,
  estado: EstadoConsulta,
): Promise<Consulta | null> {
  return getStore().actualizarEstado(id, estado);
}

export async function eliminarConsulta(id: string): Promise<boolean> {
  return getStore().eliminarConsulta(id);
}

export async function contarPorEstado(): Promise<Record<EstadoConsulta, number>> {
  return getStore().contarPorEstado();
}

export { hashIp };
