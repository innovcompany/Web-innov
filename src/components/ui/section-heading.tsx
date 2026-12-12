import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-gradient-brand" aria-hidden="true" />
        <span className="mono-label">{eyebrow}</span>
      </div>

      <Heading
        className={cn(
          "display-title w-full max-w-4xl text-[clamp(2rem,3.4vw,3.25rem)]",
          titleClassName,
        )}
      >
        {title}
      </Heading>

      {description ? (
        <p
          className={cn(
            "max-w-xl text-[0.975rem] leading-relaxed text-muted",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
