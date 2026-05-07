"use client";

import { useActionState } from "react";
import { updateFamilyNames } from "@/lib/actions/settings.actions";
import { PixelButton } from "@/components/pixel-button";
import { PixelInput } from "@/components/pixel-input";
import { PixelCard } from "@/components/pixel-card";
import type { FamilySettings } from "@/lib/domain/types";

interface FamilyNamesFormProps {
  settings: FamilySettings;
}

export function FamilyNamesForm({ settings }: FamilyNamesFormProps) {
  const [state, formAction, isPending] = useActionState(updateFamilyNames, null);

  return (
    <PixelCard borderColor="green">
      <h2 className="font-retro text-[10px] text-[#21733d] uppercase tracking-widest mb-5">
        Nombres de Familia
      </h2>
      <form action={formAction} className="space-y-4">
        <PixelInput
          name="family1Name"
          label="Nombre Familia 1"
          defaultValue={settings.family1Name}
          required
        />
        <PixelInput
          name="family2Name"
          label="Nombre Familia 2"
          defaultValue={settings.family2Name}
          required
        />

        {state?.error && (
          <p className="font-retro text-[7px] text-[#be2d06] bg-[#f95630]/10 border border-[#be2d06] px-3 py-2">
            ⚠ {state.error}
          </p>
        )}
        {state?.success && (
          <p className="font-retro text-[7px] text-[#21733d] bg-[#21733d]/10 border border-[#21733d] px-3 py-2">
            ✓ ¡Nombres actualizados!
          </p>
        )}

        <PixelButton type="submit" variant="green" disabled={isPending}>
          {isPending ? "Guardando..." : "Guardar Nombres ▶"}
        </PixelButton>
      </form>
    </PixelCard>
  );
}
