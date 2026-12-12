import { createHash, randomBytes } from "node:crypto";

export function generarId(): string {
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
