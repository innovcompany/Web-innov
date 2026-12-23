import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "outline" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full text-sm font-medium transition-[transform,background-color,border-color,box-shadow,filter] duration-300 [transition-timing-function:var(--ease-brand)] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-brand px-6 py-3.5 font-semibold text-ink hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_18px_45px_-18px_color-mix(in_srgb,var(--color-brand-orange)_75%,transparent)] active:translate-y-0",
  outline:
    "border border-line-strong bg-white/[0.02] px-6 py-3.5 text-paper hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.06] active:translate-y-0",
  ghost:
    "px-2 py-1 text-muted hover:text-paper",
};

const sheen =
  "after:pointer-events-none after:absolute after:inset-0 after:-translate-x-[130%] after:bg-[linear-gradient(115deg,transparent_25%,rgba(255,255,255,0.38)_50%,transparent_75%)] after:transition-transform after:duration-700 after:ease-out hover:after:translate-x-[130%]";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(base, variants[variant], variant !== "ghost" && sheen, className)}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], variant !== "ghost" && sheen, className)}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </button>
  );
}
