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
import { rateLimit } from "@/lib/rate-limit";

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
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headerList.get("x-real-ip")?.trim() ??
    "local";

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
