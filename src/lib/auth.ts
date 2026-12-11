import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE_NAME = "innov_admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

function getPassword(): string | null {
  const password = process.env.ADMIN_PASSWORD?.trim();
  return password && password.length >= 8 ? password : null;
}

function getSecret(): string | null {
  const secret = process.env.AUTH_SECRET?.trim();
  return secret && secret.length >= 16 ? secret : null;
}

/**
 * El panel sólo se habilita si existen ADMIN_PASSWORD (mínimo 8 caracteres)
 * y AUTH_SECRET (mínimo 16). Sin credenciales no hay acceso: no existe
 * usuario ni contraseña por defecto.
 */
export function isAdminConfigured(): boolean {
  return Boolean(getPassword() && getSecret());
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

export function verificarPassword(input: string): boolean {
  const expected = getPassword();
  if (!expected) return false;
  return timingSafeEqual(sha256(input), sha256(expected));
}

function sign(expiresAt: string): string | null {
  const secret = getSecret();
  if (!secret) return null;
  return createHmac("sha256", secret)
    .update(`innov-admin-session:${expiresAt}`)
    .digest("base64url");
}

export async function crearSesion(): Promise<void> {
  const secret = getSecret();
  if (!secret) {
    throw new Error("AUTH_SECRET no configurado.");
  }

  const expiresAt = String(Date.now() + SESSION_TTL_MS);
  const signature = sign(expiresAt);
  if (!signature) throw new Error("No se pudo firmar la sesión.");

  const jar = await cookies();
  jar.set(COOKIE_NAME, `${expiresAt}.${signature}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export async function cerrarSesion(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
}

export async function isAuthenticated(): Promise<boolean> {
  if (!isAdminConfigured()) return false;

  const jar = await cookies();
  const raw = jar.get(COOKIE_NAME)?.value;
  if (!raw) return false;

  const [expiresAt, signature] = raw.split(".");
  if (!expiresAt || !signature) return false;

  const expires = Number(expiresAt);
  if (!Number.isFinite(expires) || expires <= Date.now()) return false;

  const expected = sign(expiresAt);
  if (!expected) return false;

  const provided = Buffer.from(signature);
  const computed = Buffer.from(expected);

  if (provided.length !== computed.length) return false;
  if (!timingSafeEqual(provided, computed)) return false;

  return true;
}

export async function requireAdmin(): Promise<void> {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    redirect("/admin/login");
  }
}
