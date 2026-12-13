"use client";

import { Trash2 } from "lucide-react";

import { eliminarPostulacionAction } from "@/app/(es)/admin/actions";

export function DeletePostulacionButton({ id }: { id: string }) {
  return (
    <form
      action={eliminarPostulacionAction}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          "¿Eliminar esta postulación y su currículum de forma permanente?",
        );
        if (!confirmed) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-brand-red/30 bg-brand-red/[0.07] px-4 py-2.5 text-xs font-medium text-brand-red transition-colors hover:bg-brand-red/[0.12]"
      >
        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        Eliminar postulación
      </button>
    </form>
  );
}
