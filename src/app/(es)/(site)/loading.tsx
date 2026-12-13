export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[55vh] items-center justify-center px-5"
    >
      <span className="font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
        Cargando…
      </span>
    </div>
  );
}
