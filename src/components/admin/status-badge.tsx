import { estadoLabels, type EstadoConsulta } from "@/lib/consultas/tipos";
import { cn } from "@/lib/cn";

const styles: Record<EstadoConsulta, string> = {
  nueva: "border-brand-yellow/30 bg-brand-yellow/10 text-brand-yellow",
  "en-proceso": "border-brand-orange/30 bg-brand-orange/10 text-brand-orange",
  finalizada: "border-line-strong bg-white/[0.04] text-white/60",
};

export function StatusBadge({
  estado,
  className,
}: {
  estado: EstadoConsulta;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] uppercase",
        styles[estado],
        className,
      )}
    >
      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current" />
      {estadoLabels[estado]}
    </span>
  );
}
