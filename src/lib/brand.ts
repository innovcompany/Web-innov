import { existsSync } from "node:fs";
import path from "node:path";

const CANDIDATES = [
  "innov-logo-transparent.svg",
  "innov-logo.png",
  "innov-logo.svg",
  "innov-logo.avif",
] as const;

/**
 * Detecta si el logo original está disponible en /public/images.
 * Mientras no exista, la interfaz usa un wordmark tipográfico provisional
 * (no se redibuja ni se inventa el logo).
 */
export function getLogoUrl(): string | null {
  for (const file of CANDIDATES) {
    if (existsSync(path.join(process.cwd(), "public", "images", file))) {
      return `/images/${file}`;
    }
  }

  return null;
}
