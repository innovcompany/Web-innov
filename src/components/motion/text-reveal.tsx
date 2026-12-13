"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type TextRevealPart = {
  text: string;
  className?: string;
};

type TextRevealTag = "h1" | "h2" | "h3" | "p" | "span";

type TextRevealProps = {
  text: string | readonly TextRevealPart[];
  as?: TextRevealTag;
  className?: string;
  delay?: number;
  stagger?: number;
  id?: string;
  /**
   * Para títulos above-the-fold (hero). Se renderiza visible desde el primer
   * paint y anima solo con CSS, sin esperar a la hidratación. Evita que el
   * elemento LCP quede oculto hasta que corre el JavaScript.
   */
  priority?: boolean;
};

/**
 * Revela un título palabra por palabra con una máscara vertical. Se activa
 * cuando entra en viewport y respeta prefers-reduced-motion.
 */
export function TextReveal({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 55,
  id,
  priority = false,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (priority) return;

    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            element.classList.add("is-visible");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "9999px 0px -6% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [priority]);

  const parts: readonly TextRevealPart[] =
    typeof text === "string" ? [{ text }] : text;

  const words = parts.flatMap((part) =>
    part.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, className: part.className })),
  );
  const plainText = parts.map((part) => part.text).join(" ");

  const rootClassName = [
    "text-reveal",
    priority ? "text-reveal--priority is-visible" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      ref={ref as never}
      id={id}
      aria-label={plainText}
      className={rootClassName}
    >
      {words.map(({ word, className: wordClassName }, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="text-reveal__word"
        >
          <span
            className={
              wordClassName
                ? `text-reveal__inner ${wordClassName}`
                : "text-reveal__inner"
            }
            style={
              {
                "--word-delay": `${delay + index * stagger}ms`,
              } as CSSProperties
            }
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
