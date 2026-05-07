"use client";

import { useActionState } from "react";
import { createPaymentLine, deletePaymentLine } from "@/lib/actions/payment-line.actions";
import { PixelButton } from "@/components/pixel-button";
import { PixelInput } from "@/components/pixel-input";
import { PixelCard } from "@/components/pixel-card";
import { CurrencyDisplay } from "@/components/currency-display";
import type { PaymentLine } from "@/lib/domain/types";

interface PaymentLinesManagerProps {
  lines: PaymentLine[];
}

function DeleteLineButton({ lineId, lineName }: { lineId: string; lineName: string }) {
  async function handleDelete() {
    if (!confirm(`¿Eliminar "${lineName}"? También se borrarán todos los pagos de esta línea.`)) return;
    await deletePaymentLine(lineId);
  }

  return (
    <form action={handleDelete}>
      <PixelButton type="submit" variant="danger" className="!text-[7px] !py-1 !px-3">
        Eliminar
      </PixelButton>
    </form>
  );
}

export function PaymentLinesManager({ lines }: PaymentLinesManagerProps) {
  const [createState, createAction, isCreating] = useActionState(createPaymentLine, null);

  return (
    <PixelCard borderColor="blue">
      <h2 className="font-retro text-[10px] text-[#006d8c] uppercase tracking-widest mb-5">
        Líneas de Pago
      </h2>

      {/* Existing lines */}
      {lines.length === 0 ? (
        <p className="font-body text-sm text-[#818177] mb-5">Aún no hay líneas de pago definidas.</p>
      ) : (
        <ul className="divide-y-2 divide-[#e9e9da] mb-6">
          {lines.map((line) => (
            <li key={String(line.id)} className="flex items-center gap-4 py-3">
              <div className="flex-1 min-w-0">
                <p className="font-headline font-semibold text-sm text-[#1a1c1a]">{line.name}</p>
                <p className="font-body text-xs text-[#818177]">
                  Meta: <CurrencyDisplay amount={line.targetAmount} size="sm" />
                </p>
              </div>
              <DeleteLineButton lineId={String(line.id)} lineName={line.name} />
            </li>
          ))}
        </ul>
      )}

      {/* Add new line */}
      <div className="border-t-2 border-[#e9e9da] pt-4">
        <h3 className="font-retro text-[8px] text-[#006d8c] uppercase tracking-wide mb-3">
          Agregar Línea de Pago
        </h3>
        <form action={createAction} className="space-y-3">
          <PixelInput name="name" label="Nombre de la Línea" placeholder="Ej: Enganche" required />
          <PixelInput
            name="targetAmount"
            label="Meta (CLP $)"
            type="number"
            min="1"
            step="1"
            placeholder="0"
            required
          />

          {createState?.error && (
            <p className="font-retro text-[7px] text-[#be2d06] bg-[#f95630]/10 border border-[#be2d06] px-3 py-2">
              ⚠ {createState.error}
            </p>
          )}
          {createState?.success && (
            <p className="font-retro text-[7px] text-[#21733d] bg-[#21733d]/10 border border-[#21733d] px-3 py-2">
              ✓ ¡Línea agregada!
            </p>
          )}

          <PixelButton type="submit" variant="blue" disabled={isCreating}>
            {isCreating ? "Agregando..." : "Agregar Línea ▶"}
          </PixelButton>
        </form>
      </div>
    </PixelCard>
  );
}
