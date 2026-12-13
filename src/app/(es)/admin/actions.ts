"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import {
  cerrarSesion,
  crearSesion,
  isAdminConfigured,
  requireAdmin,
  verificarPassword,
} from "@/lib/auth";
import { actualizarEstado, eliminarConsulta } from "@/lib/consultas/store";
import { isEstadoConsulta } from "@/lib/consultas/tipos";
import { cloudflareRateLimit, rateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/request-security";
import {
  actualizarEstadoPostulacion,
  eliminarPostulacion,
  obtenerPostulacion,
} from "@/lib/postulaciones/store";
import { isEstadoPostulacion } from "@/lib/postulaciones/tipos";
import { eliminarCv } from "@/lib/postulaciones/storage";

export type LoginState = {
  error?: string;
};

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!isAdminConfigured()) {
    return { error: "El panel no está configurado en este entorno." };
  }

  const password = String(formData.get("password") ?? "");
  if (password.trim().length === 0) {
    return { error: "Ingresá la contraseña." };
  }

  const headerList = await headers();
  const ip = getClientIp(headerList) ?? "local";
  const edgeLimited = await cloudflareRateLimit(`admin-login:${ip}`, "login");
  if (!edgeLimited) {
    return { error: "Demasiados intentos fallidos. Esperá un minuto." };
  }

  const limit = rateLimit(`admin-login:${ip}`, 6, 10 * 60 * 1000);
  if (!limit.ok) {
    const minutes = Math.max(1, Math.ceil(limit.retryAfter / 60));
    return { error: `Demasiados intentos fallidos. Esperá ${minutes} minuto(s).` };
  }

  if (!verificarPassword(password)) {
    return { error: "Contraseña incorrecta." };
  }

  await crearSesion();
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await cerrarSesion();
  redirect("/admin/login");
}

export async function actualizarEstadoAction(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const estado = formData.get("estado");

  if (!id || !isEstadoConsulta(estado)) return;

  await actualizarEstado(id, estado);
  revalidatePath("/admin");
  revalidatePath(`/admin/consultas/${id}`);
}

export async function eliminarConsultaAction(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await eliminarConsulta(id);
  revalidatePath("/admin");
  redirect("/admin");
}

export async function actualizarEstadoPostulacionAction(
  formData: FormData,
): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const estado = formData.get("estado");
  if (!/^[0-9a-f-]{36}$/i.test(id) || !isEstadoPostulacion(estado)) {
    throw new Error("La postulación o el estado no son válidos.");
  }

  const postulacion = await actualizarEstadoPostulacion(id, estado);
  if (!postulacion) {
    throw new Error("No se encontró la postulación que se quería actualizar.");
  }

  revalidatePath("/admin/postulaciones");
  revalidatePath(`/admin/postulaciones/${id}`);
}

export async function eliminarPostulacionAction(
  formData: FormData,
): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    throw new Error("El identificador de la postulación no es válido.");
  }

  const postulacion = await obtenerPostulacion(id);
  if (!postulacion) {
    throw new Error("No se encontró la postulación que se quería eliminar.");
  }

  await eliminarCv(postulacion.cvPath);
  const deletedPath = await eliminarPostulacion(id);
  if (deletedPath !== null && deletedPath !== postulacion.cvPath) {
    throw new Error("La postulación eliminada no coincide con su currículum.");
  }

  revalidatePath("/admin/postulaciones");
  redirect("/admin/postulaciones");
}
