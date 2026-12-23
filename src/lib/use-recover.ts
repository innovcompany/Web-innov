import { useEffect } from "react";

const KEY = "innov:recarga";

/**
 * Tras un deploy, una pestaña abierta pide archivos de la versión anterior y
 * cae en el error boundary. Recargar trae la versión nueva. Solo se hace una
 * vez por minuto para no entrar en bucle si el error es otro.
 */
export function useRecover(error: Error) {
  useEffect(() => {
    console.error("[app] Unhandled error:", error);
    try {
      const last = Number(window.sessionStorage.getItem(KEY) ?? 0);
      if (Date.now() - last < 60_000) return;
      window.sessionStorage.setItem(KEY, String(Date.now()));
    } catch {
      return; // Sin almacenamiento no hay protección contra el bucle.
    }
    window.location.reload();
  }, [error]);
}
