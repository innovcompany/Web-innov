"use client";

import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
};

const PALETTE: [number, number, number][] = [
  [230, 198, 76],
  [229, 139, 53],
  [201, 35, 40],
];

let lastPaletteRead = 0;

/** Lee los colores de marca animados (--brand-1..3) para que el canvas siga la paleta. */
function refreshPalette(): void {
  if (typeof window === "undefined") return;
  const now = performance.now();
  if (now - lastPaletteRead < 400) return;
  lastPaletteRead = now;

  const styles = getComputedStyle(document.documentElement);
  ["--brand-1", "--brand-2", "--brand-3"].forEach((name, index) => {
    const raw = styles.getPropertyValue(name);
    const numbers = raw.match(/[\d.]+/g);
    if (numbers && numbers.length >= 3) {
      const k = raw.includes("color(") ? 255 : 1;
      PALETTE[index] = [
        Math.round(Number(numbers[0]) * k),
        Math.round(Number(numbers[1]) * k),
        Math.round(Number(numbers[2]) * k),
      ];
    }
  });
}

function colorAt(position: number, alpha: number): string {
  refreshPalette();
  const t = Math.min(1, Math.max(0, position));
  const scaled = t * (PALETTE.length - 1);
  const index = Math.min(PALETTE.length - 2, Math.floor(scaled));
  const local = scaled - index;

  const fallback: [number, number, number] = [255, 255, 255];
  const from = PALETTE[index] ?? PALETTE[0] ?? fallback;
  const to = PALETTE[index + 1] ?? PALETTE[PALETTE.length - 1] ?? fallback;

  const r = Math.round(from[0] + (to[0] - from[0]) * local);
  const g = Math.round(from[1] + (to[1] - from[1]) * local);
  const b = Math.round(from[2] + (to[2] - from[2]) * local);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Red de nodos conectados. Un único canvas, densidad acotada y pausa
 * automática cuando la pestaña o la sección no están visibles.
 */
export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: Node[] = [];
    let frame = 0;
    let lastTime = 0;
    let lastPaint = 0;
    let idleHandle = 0;
    let idleCancel: (() => void) | null = null;
    let visible = true;
    let staticDrawn = false;

    const getNodeCount = (w: number): number => {
      if (w < 640) return 20;
      if (w < 1024) return 30;
      return 48;
    };

    const seed = () => {
      const count = getNodeCount(width);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: 0.7 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();

      if (reducedMotion) {
        drawStatic();
      }
    };

    const drawFrame = (delta: number) => {
      context.clearRect(0, 0, width, height);

      const maxDistance = Math.min(170, Math.max(110, width * 0.1));
      const maxDistanceSq = maxDistance * maxDistance;

      for (const node of nodes) {
        node.x += node.vx * delta;
        node.y += node.vy * delta;

        node.vx *= 0.995;
        node.vy *= 0.995;
        node.vx = Math.max(-0.5, Math.min(0.5, node.vx));
        node.vy = Math.max(-0.5, Math.min(0.5, node.vy));

        if (node.x < -20) node.x = width + 20;
        if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        if (node.y > height + 20) node.y = -20;
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (!a) continue;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          if (!b) continue;

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distanceSq = dx * dx + dy * dy;

          if (distanceSq > maxDistanceSq) continue;

          const distance = Math.sqrt(distanceSq);
          const strength = 1 - distance / maxDistance;
          const position = (a.x + b.x) / 2 / Math.max(1, width);

          context.beginPath();
          context.strokeStyle = colorAt(position, strength * 0.22);
          context.lineWidth = 0.7;
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      for (const node of nodes) {
        const pulse = 0.55 + Math.sin(node.phase + performance.now() / 2400) * 0.25;
        const position = node.x / Math.max(1, width);

        context.beginPath();
        context.fillStyle = colorAt(position, pulse);
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fill();

        if (node.radius > 1.7) {
          context.beginPath();
          context.fillStyle = colorAt(position, 0.06);
          context.arc(node.x, node.y, node.radius * 5, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const drawStatic = () => {
      if (staticDrawn) return;
      drawFrame(0);
      staticDrawn = true;
    };

    const loop = (time: number) => {
      if (!visible) return;

      // ~30 fps: el movimiento es lento y no necesita 60 fps.
      if (time - lastPaint < 33) {
        frame = requestAnimationFrame(loop);
        return;
      }

      if (!lastTime) lastTime = time;
      const delta = Math.min(3, (time - lastTime) / 16.667);
      lastTime = time;
      lastPaint = time;

      drawFrame(delta);
      frame = requestAnimationFrame(loop);
    };

    const run = () => {
      if (reducedMotion) {
        drawStatic();
        return;
      }
      cancelAnimationFrame(frame);
      lastTime = 0;
      lastPaint = 0;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      if (idleCancel) {
        idleCancel();
        idleCancel = null;
      }
    };

    // Arranca cuando el navegador está libre: evita pelear con la hidratación
    // y el primer paint (TBT/LCP) en equipos lentos.
    const scheduleStart = () => {
      if (reducedMotion) {
        drawStatic();
        return;
      }

      stop();

      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(
          () => {
            idleCancel = null;
            if (visible && !document.hidden) run();
          },
          { timeout: 1200 },
        );
        idleCancel = () => window.cancelIdleCallback(idleHandle);
      } else {
        idleHandle = window.setTimeout(() => {
          idleCancel = null;
          if (visible && !document.hidden) run();
        }, 250);
        idleCancel = () => window.clearTimeout(idleHandle);
      }
    };

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !reducedMotion) {
        scheduleStart();
      } else {
        stop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        visible = entry.isIntersecting && !document.hidden;
        if (visible && !reducedMotion) {
          scheduleStart();
        } else {
          stop();
        }
      },
      { threshold: 0.05 },
    );

    resize();

    if (!reducedMotion) {
      observer.observe(canvas);
      document.addEventListener("visibilitychange", onVisibility);
      scheduleStart();
    }

    const resizeObserver = new ResizeObserver(() => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === width && rect.height === height) return;
      resize();
      if (!reducedMotion && visible) scheduleStart();
    });

    resizeObserver.observe(canvas);

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
