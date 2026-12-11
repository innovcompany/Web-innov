import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";

type LogoProps = {
  src: string | null;
  href?: string;
  className?: string;
  priority?: boolean;
  label?: string;
};

/**
 * Marca INNOV. Si el logo original está en /public/images se usa tal cual.
 * Si no, se muestra un wordmark tipográfico provisional (no se redibuja
 * ni se reinterpreta el logo).
 */
export function Logo({ src, href = "/", className, priority, label }: LogoProps) {
  const content = src ? (
    <Image
      src={src}
      alt="INNOV"
      width={140}
      height={38}
      priority={priority}
      className="h-8 w-auto object-contain"
    />
  ) : (
    <span className="font-display text-[1.4rem] leading-none font-semibold tracking-[-0.055em]">
      INNOV<span className="text-gradient">.</span>
    </span>
  );

  if (!href) {
    return (
      <span className={cn("inline-flex items-center", className)} aria-label={label ?? "INNOV"}>
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-label={label ?? "INNOV — ir al inicio"}
      className={cn(
        "inline-flex items-center transition-opacity duration-300 hover:opacity-80",
        className,
      )}
    >
      {content}
    </Link>
  );
}
