"use client";

import { Trash2 } from "lucide-react";

import { eliminarConsultaAction } from "@/app/(es)/admin/actions";

export function DeleteConsultaButton({ id }: { id: string }) {
  return (
    <form
      action={eliminarConsultaAction}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          "¿Eliminar esta consulta de forma permanente? Esta acción no se puede deshacer.",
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
        Eliminar consulta
      </button>
    </form>
  );
}
