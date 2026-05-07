"use client";

import { useActionState } from "react";
import { addPayment } from "@/lib/actions/payment.actions";
import { PixelButton } from "@/components/pixel-button";
import { PixelInput } from "@/components/pixel-input";
import { PixelCard } from "@/components/pixel-card";
import type { PaymentLine, FamilySettings } from "@/lib/domain/types";
import { FAMILY_1, FAMILY_2 } from "@/lib/domain/types";

const today = new Date().toISOString().split("T")[0];

interface AddPaymentFormProps {
  lines: PaymentLine[];
  settings: FamilySettings;
}

export function AddPaymentForm({ lines, settings }: AddPaymentFormProps) {
  const [state, formAction, isPending] = useActionState(addPayment, null);

  return (
    <section>
      <h2 className="font-retro text-[10px] text-[#21733d] uppercase tracking-widest mb-4">
        Registrar Pago
      </h2>

      <PixelCard borderColor="green">
        <form action={formAction} className="space-y-4">
          {/* Quest Line */}
          <div className="flex flex-col gap-1">
            <label className="font-retro text-[8px] text-[#373830] uppercase tracking-wide">
              Línea de Pago
            </label>
            <select
              name="paymentLineId"
              required
              className="w-full px-4 py-3 bg-[#fefdf1] border-2 border-[#373830] font-body text-sm text-[#1a1c1a] focus:outline-none focus:border-[#21733d] cursor-pointer"
            >
              <option value="">— Elegí una línea —</option>
              {lines.map((line) => (
                <option key={String(line.id)} value={String(line.id)}>
                  {line.name}
                </option>
              ))}
            </select>

          </div>

          {/* Family */}
          <div className="flex flex-col gap-1">
            <label className="font-retro text-[8px] text-[#373830] uppercase tracking-wide">
              Familia
            </label>
            <select
              name="familyId"
              required
              className="w-full px-4 py-3 bg-[#fefdf1] border-2 border-[#373830] font-body text-sm text-[#1a1c1a] focus:outline-none focus:border-[#21733d] cursor-pointer"
            >
              <option value="">— Elegí una familia —</option>
              <option value={String(FAMILY_1)}>{settings.family1Name}</option>
              <option value={String(FAMILY_2)}>{settings.family2Name}</option>
            </select>

          </div>

          {/* Amount */}
          <PixelInput
            name="amount"
            label="Monto (CLP $)"
            type="number"
            min="1"
            step="1"
            placeholder="0"
            required

          />

          {/* Payment Date */}
          <PixelInput
            name="paymentDate"
            label="Fecha de Pago"
            type="date"
            defaultValue={today}
            required

          />

          {/* Notes */}
          <div className="flex flex-col gap-1">
            <label className="font-retro text-[8px] text-[#373830] uppercase tracking-wide">
              Notas
              <span className="font-body text-[10px] text-[#818177] normal-case ml-1">(opcional)</span>
            </label>
            <textarea
              name="notes"
              rows={2}
              placeholder="Descripción breve..."
              className="w-full px-4 py-3 bg-[#fefdf1] border-2 border-[#373830] font-body text-sm text-[#1a1c1a] placeholder:text-[#babaaf] focus:outline-none focus:border-[#21733d] resize-none"
            />
          </div>

          {/* Attachment */}
          <div className="flex flex-col gap-1">
            <label className="font-retro text-[8px] text-[#373830] uppercase tracking-wide">
              Adjunto
              <span className="font-body text-[10px] text-[#818177] normal-case ml-1">(opcional, máx 5 MB)</span>
            </label>
            <input
              type="file"
              name="attachment"
              accept="image/*,.pdf"
              className="w-full font-body text-sm text-[#373830] file:mr-3 file:py-2 file:px-4 file:border-2 file:border-[#373830] file:bg-[#e9e9da] file:font-retro file:text-[8px] file:cursor-pointer hover:file:bg-[#d5d5c5] cursor-pointer"
            />

          </div>

          {/* Global error */}
          {state?.error && (
            <p className="font-retro text-[7px] text-[#be2d06] bg-[#f95630]/10 border border-[#be2d06] px-3 py-2">
              ⚠ {state.error}
            </p>
          )}

          {/* Success */}
          {state?.success && (
            <p className="font-retro text-[7px] text-[#21733d] bg-[#21733d]/10 border border-[#21733d] px-3 py-2">
              ✓ ¡Pago registrado!
            </p>
          )}

          <PixelButton type="submit" variant="green" disabled={isPending} className="w-full">
            {isPending ? "Guardando..." : "Registrar Pago ▶"}
          </PixelButton>
        </form>
      </PixelCard>
    </section>
  );
}
