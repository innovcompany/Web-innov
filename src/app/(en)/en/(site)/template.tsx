import type { ReactNode } from "react";

/** Transición de entrada para cada navegación entre páginas. */
export default function SiteTemplate({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
