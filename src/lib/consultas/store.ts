import { createHash, randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

import type { Consulta, EstadoConsulta, NuevaConsulta } from "@/lib/consultas/tipos";

/**
 * Persistencia local basada en archivo JSON.
 *
 * Es una implementación válida para un servidor único (VPS, contenedor con
 * volumen persistente). En plataformas serverless el filesystem es efímero:
 * antes de desplegar allí hay que sustituir este módulo por un adaptador de
 * base de datos. La interfaz pública (crear/listar/actualizar/eliminar) está
 * pensada para que ese reemplazo no afecte a la aplicación.
 */

const DATA_DIR =
  process.env.CONSULTAS_DATA_DIR?.trim() || path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "consultas.json");
const MAX_REGISTROS = 5000;

let queue: Promise<void> = Promise.resolve();

function withLock<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task, task);
  queue = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

function isConsulta(value: unknown): value is Consulta {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.creadaEn === "string" &&
    typeof record.email === "string" &&
    typeof record.nombre === "string" &&
    typeof record.mensaje === "string"
  );
}

async function readAll(): Promise<Consulta[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isConsulta);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function writeAll(consultas: Consulta[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${DATA_FILE}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(consultas, null, 2), "utf8");
  await fs.rename(tmp, DATA_FILE);
}

function generarId(): string {
  const now = new Date();
  const stamp = [
    String(now.getFullYear()).slice(2),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("");
  return `INN-${stamp}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export function hashIp(ip: string | null): string | undefined {
  if (!ip) return undefined;
  const salt = process.env.CONSULTAS_HASH_SALT?.trim() ?? "innov-consultas";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 16);
}

export async function crearConsulta(
  input: NuevaConsulta,
  meta: Consulta["meta"] = {},
): Promise<Consulta> {
  return withLock(async () => {
    const consultas = await readAll();
    const now = new Date().toISOString();

    const consulta: Consulta = {
      id: generarId(),
      creadaEn: now,
      actualizadaEn: now,
      estado: "nueva",
      nombre: input.nombre,
      empresa: input.empresa ?? null,
      email: input.email,
      telefono: input.telefono ?? null,
      servicio: input.servicio,
      mensaje: input.mensaje,
      meta,
    };

    consultas.unshift(consulta);
    await writeAll(consultas.slice(0, MAX_REGISTROS));
    return consulta;
  });
}

export async function listarConsultas(filtros?: {
  estado?: EstadoConsulta;
  q?: string;
}): Promise<Consulta[]> {
  const consultas = await readAll();
  const query = filtros?.q?.trim().toLowerCase() ?? "";

  return consultas
    .filter((consulta) => {
      if (filtros?.estado && consulta.estado !== filtros.estado) return false;
      if (!query) return true;

      const haystack = [
        consulta.id,
        consulta.nombre,
        consulta.email,
        consulta.empresa ?? "",
        consulta.telefono ?? "",
        consulta.servicio,
        consulta.mensaje,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    })
    .sort((a, b) => b.creadaEn.localeCompare(a.creadaEn));
}

export async function obtenerConsulta(id: string): Promise<Consulta | null> {
  const consultas = await readAll();
  return consultas.find((consulta) => consulta.id === id) ?? null;
}

export async function actualizarEstado(
  id: string,
  estado: EstadoConsulta,
): Promise<Consulta | null> {
  return withLock(async () => {
    const consultas = await readAll();
    const index = consultas.findIndex((consulta) => consulta.id === id);
    if (index === -1) return null;

    const actual = consultas[index];
    if (!actual) return null;

    const actualizada: Consulta = {
      ...actual,
      estado,
      actualizadaEn: new Date().toISOString(),
    };

    consultas[index] = actualizada;
    await writeAll(consultas);
    return actualizada;
  });
}

export async function eliminarConsulta(id: string): Promise<boolean> {
  return withLock(async () => {
    const consultas = await readAll();
    const restantes = consultas.filter((consulta) => consulta.id !== id);
    if (restantes.length === consultas.length) return false;
    await writeAll(restantes);
    return true;
  });
}

export async function contarPorEstado(): Promise<Record<EstadoConsulta, number>> {
  const consultas = await readAll();
  return consultas.reduce<Record<EstadoConsulta, number>>(
    (acc, consulta) => {
      acc[consulta.estado] = (acc[consulta.estado] ?? 0) + 1;
      return acc;
    },
    { nueva: 0, "en-proceso": 0, finalizada: 0 },
  );
}
