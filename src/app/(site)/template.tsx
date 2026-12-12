import type { ReactNode } from "react";

/**
 * Transición de entrada para cada navegación entre páginas. Se apoya en una
 * animación CSS para ejecutarse incluso antes de hidratar.
 */
export default function SiteTemplate({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
