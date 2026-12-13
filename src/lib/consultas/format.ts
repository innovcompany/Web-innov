import { getServicioOptions } from "@/content/servicios";

export function servicioLabel(value: string): string {
  return (
    getServicioOptions().find((option) => option.value === value)?.label ??
    value
  );
}

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Argentina/Buenos_Aires",
});

export function formatFecha(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return dateFormatter.format(date);
}
