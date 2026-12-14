import type { Locale } from "@/lib/i18n";

/**
 * Tecnologías y capacidades que usamos como referencia.
 * No es una lista cerrada: el stack se define según el problema del cliente.
 */
export const tecnologias = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  ".NET",
  "Java",
  "PHP",
  "Go",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Docker",
  "AWS",
  "Azure",
  "Linux",
  "APIs REST",
  "GraphQL",
  "Automatización",
  "IA aplicada",
] as const;

export const tecnologiasEn = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  ".NET",
  "Java",
  "PHP",
  "Go",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Docker",
  "AWS",
  "Azure",
  "Linux",
  "REST APIs",
  "GraphQL",
  "Automation",
  "Applied AI",
] as const;

export const tecnologiasPt = [
  ...tecnologiasEn.slice(0, 16),
  "APIs REST",
  "GraphQL",
  "Automação",
  "IA aplicada",
] as const;

export const lenguajes = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Java",
  "C#",
  "PHP",
  "Go",
  "SQL",
] as const;

export function getTecnologias(locale: Locale = "es"): readonly string[] {
  return locale === "en" ? tecnologiasEn : locale === "pt" ? tecnologiasPt : tecnologias;
}
