"use client";

import { useActionState } from "react";
import { signIn } from "@/lib/actions/auth.actions";

type ActionState = { error?: string; success?: string } | null;

export default function LoginPage() {
  const [state, action, isPending] = useActionState<ActionState, FormData>(
    signIn,
    null
  );

  return (
    <div className="w-full max-w-sm">
      {/* Header */}
      <div className="text-center mb-10">
        <p className="font-retro text-[9px] text-[#21733d] tracking-widest mb-3 uppercase">
          Misión Mundial
        </p>
        <h1 className="font-headline font-extrabold text-4xl text-[#1a1c1a] tracking-tight leading-tight">
          El Libro del Aventurero
        </h1>
        <p className="font-body text-sm text-[#64655c] mt-2">
          Ingresá tus credenciales para acceder al reino
        </p>
      </div>

      {/* Card */}
      <div
        className="bg-white pixel-border border-[#21733d] pixel-shadow-green rounded-2xl p-8"
      >
        <form action={action} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="font-retro text-[8px] text-[#64655c] uppercase tracking-wider">
              Correo
            </label>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              className="w-full border-2 border-[#babaaf] rounded-lg px-4 py-3 font-body text-sm text-[#373830] bg-[#fefdf1] focus:outline-none focus:border-[#21733d] transition-colors"
              placeholder="ranger@realm.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-retro text-[8px] text-[#64655c] uppercase tracking-wider">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="w-full border-2 border-[#babaaf] rounded-lg px-4 py-3 font-body text-sm text-[#373830] bg-[#fefdf1] focus:outline-none focus:border-[#21733d] transition-colors"
              placeholder="••••••••"
            />
          </div>

          {state?.error && (
            <p className="font-retro text-[8px] text-[#be2d06] bg-[#f95630]/10 border border-[#f95630] rounded-lg px-3 py-2">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-[#21733d] hover:bg-[#0e6632] disabled:opacity-60 text-white font-retro text-[10px] py-4 rounded-xl border-4 border-[#0b6430] transition-colors cursor-pointer pixel-shadow-green hover:translate-y-[-2px] active:translate-y-0 active:shadow-none"
          >
            {isPending ? "INGRESANDO..." : "ENTRAR AL REINO"}
          </button>
        </form>
      </div>

      <p className="text-center font-body text-xs text-[#818177] mt-6">
        Misión de Adquisición de Tierras — Acceso Privado
      </p>
    </div>
  );
}
