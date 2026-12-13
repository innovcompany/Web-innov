"use client";

import { Loader2, LockKeyhole } from "lucide-react";
import { useActionState } from "react";

import { loginAction, type LoginState } from "@/app/(es)/admin/actions";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="mt-8 flex flex-col gap-4">
      <input type="hidden" name="username" value="admin" />

      <div>
        <label htmlFor="password" className="mb-2 block text-xs font-medium text-white/75">
          Contraseña
        </label>
        <div className="relative">
          <LockKeyhole
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-dim"
            aria-hidden="true"
          />
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            autoFocus
            aria-invalid={state.error ? true : undefined}
            aria-describedby={state.error ? "login-error" : undefined}
            className="w-full rounded-xl border border-line bg-white/[0.03] py-3 pr-4 pl-11 text-sm text-paper transition-colors placeholder:text-white/25 focus:border-brand-yellow/60 focus:bg-white/[0.05] focus:outline-none"
            placeholder="••••••••"
          />
        </div>
      </div>

      {state.error ? (
        <p
          id="login-error"
          role="alert"
          className="rounded-lg border border-brand-red/30 bg-brand-red/[0.08] px-3.5 py-2.5 text-xs text-white/80"
        >
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-brand px-5 py-3.5 text-sm font-semibold text-ink transition-[filter,opacity] duration-300 hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Verificando…
          </>
        ) : (
          "Ingresar al panel"
        )}
      </button>

      <p className="text-center text-[11px] leading-relaxed text-dim">
        Acceso restringido. Los intentos fallidos se limitan por seguridad.
      </p>
    </form>
  );
}
