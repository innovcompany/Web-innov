import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";

import { LogoCompactArt, LogoFullArt } from "./logo-art";

type LogoProps = {
  src: string | null;
  href?: string;
  className?: string;
  priority?: boolean;
  label?: string;
  /** Usa el logo vectorial inline que reacciona al scroll (solo con logo SVG). */
  adaptive?: boolean;
  /** Con `adaptive`: true muestra la versión reducida. */
  compact?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Marca INNOV.company. Si el logo original está en /public/images se usa tal cual.
 * Si no, se muestra un wordmark tipográfico provisional (no se redibuja
 * ni se reinterpreta el logo).
 */
export function Logo({
  src,
  href = "/",
  className,
  priority,
  label,
  adaptive = false,
  compact = false,
  onClick,
}: LogoProps) {
  const isSvg = Boolean(src?.endsWith(".svg"));

  const content =
    src && adaptive && isSvg ? (
      <span
        data-compact={compact ? "true" : "false"}
        className="logo-adaptive relative block h-16"
      >
        <span className="logo-layer logo-layer-full">
          <LogoFullArt compact={compact} />
        </span>
        <span className="logo-layer logo-layer-compact">
          <LogoCompactArt />
        </span>
      </span>
    ) : src ? (
      <Image
        src={src}
        alt="INNOV.company"
        width={140}
        height={58}
        priority={priority}
        unoptimized={isSvg}
        className="h-16 w-auto object-contain"
      />
    ) : (
      <span className="font-display text-[1.08rem] leading-none font-semibold tracking-[-0.045em] sm:text-[1.18rem]">
        INNOV<span className="text-gradient">.company</span>
      </span>
    );

  if (!href) {
    return (
      <span
        className={cn("inline-flex items-center", className)}
        aria-label={label ?? "INNOV.company"}
      >
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={label ?? "INNOV.company — ir al inicio"}
      className={cn(
        "inline-flex items-center transition-opacity duration-300 hover:opacity-80",
        className,
      )}
    >
      {content}
    </Link>
  );
}
