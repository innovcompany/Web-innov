export type ClassValue = string | false | null | undefined;

/**
 * Une clases descartando valores vacíos.
 * Se puede reemplazar por clsx + tailwind-merge cuando el sistema de
 * componentes lo requiera.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
