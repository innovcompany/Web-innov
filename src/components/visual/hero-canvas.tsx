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

const PALETTE = [
  [230, 198, 76],
  [229, 139, 53],
  [201, 35, 40],
] as const;

function colorAt(position: number, alpha: number): string {
  const t = Math.min(1, Math.max(0, position));
  const scaled = t * (PALETTE.length - 1);
  const index = Math.min(PALETTE.length - 2, Math.floor(scaled));
  const local = scaled - index;

  const from = PALETTE[index] ?? PALETTE[0];
  const to = PALETTE[index + 1] ?? PALETTE[PALETTE.length - 1] ?? PALETTE[0];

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
    let visible = true;
    let staticDrawn = false;

    const mouse = { x: 0, y: 0, active: false };

    const getNodeCount = (w: number): number => {
      if (w < 640) return 26;
      if (w < 1024) return 42;
      return 68;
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
      dpr = Math.min(window.devicePixelRatio || 1, 2);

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

      const maxDistance = Math.min(190, Math.max(120, width * 0.12));
      const maxDistanceSq = maxDistance * maxDistance;

      for (const node of nodes) {
        node.x += node.vx * delta;
        node.y += node.vy * delta;

        if (mouse.active) {
          const dx = node.x - mouse.x;
          const dy = node.y - mouse.y;
          const distanceSq = dx * dx + dy * dy;
          const influence = 170;

          if (distanceSq < influence * influence && distanceSq > 1) {
            const distance = Math.sqrt(distanceSq);
            const force = ((influence - distance) / influence) * 0.05;
            node.vx += (dx / distance) * force;
            node.vy += (dy / distance) * force;
          }
        }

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

      if (!lastTime) lastTime = time;
      const delta = Math.min(3, (time - lastTime) / 16.667);
      lastTime = time;

      drawFrame(delta);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reducedMotion) {
        drawStatic();
        return;
      }
      cancelAnimationFrame(frame);
      lastTime = 0;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.active = true;
    };

    const onPointerLeave = () => {
      mouse.active = false;
    };

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !reducedMotion) {
        start();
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
          start();
        } else {
          stop();
        }
      },
      { threshold: 0.05 },
    );

    resize();

    if (!reducedMotion) {
      observer.observe(canvas);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave);
      document.addEventListener("visibilitychange", onVisibility);
      start();
    }

    const resizeObserver = new ResizeObserver(() => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === width && rect.height === height) return;
      resize();
      if (!reducedMotion && visible) start();
    });

    resizeObserver.observe(canvas);

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
