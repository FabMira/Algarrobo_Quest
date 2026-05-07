"use client";

import { useState } from "react";
import { deletePayment } from "@/lib/actions/payment.actions";
import { CurrencyDisplay } from "@/components/currency-display";
import { PixelCard } from "@/components/pixel-card";
import { AttachmentModal } from "@/components/attachment-modal";
import type { Payment } from "@/lib/domain/types";
import { FAMILY_1 } from "@/lib/domain/types";

type RecentPayment = Payment & { lineName: string };

interface RecentPaymentsProps {
  payments: RecentPayment[];
  family1Name: string;
  family2Name: string;
}

const DATE_FORMAT = new Intl.DateTimeFormat("es-AR", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function RecentPayments({
  payments,
  family1Name,
  family2Name,
}: RecentPaymentsProps) {
  const [activeUrl, setActiveUrl] = useState<string | null>(null);

  return (
    <section>
      <h2 className="font-retro text-[10px] text-[#21733d] uppercase tracking-widest mb-4">
        Registro: Últimos Pagos
      </h2>

      {payments.length === 0 ? (
        <PixelCard borderColor="gray" className="text-center py-10">
          <p className="font-retro text-[9px] text-[#818177]">Aún no hay pagos registrados.</p>
          <p className="font-body text-sm text-[#babaaf] mt-2">¡Agregá el primer pago para comenzar la misión!</p>
        </PixelCard>
      ) : (
        <PixelCard borderColor="gray" className="!p-0 overflow-hidden">
          <ul className="divide-y-2 divide-[#e9e9da]">
            {payments.map((payment) => {
              const isFamily1 = payment.familyId === FAMILY_1;
              const familyName = isFamily1 ? family1Name : family2Name;
              const familyColor = isFamily1 ? "#21733d" : "#006d8c";

              return (
                <li key={String(payment.id)} className="flex items-center gap-4 px-6 py-4 hover:bg-[#fbfaed] transition-colors">
                  {/* Family dot */}
                  <div
                    className="w-3 h-3 rounded-sm shrink-0"
                    style={{ backgroundColor: familyColor }}
                  />

                  {/* Main info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-headline font-semibold text-sm text-[#1a1c1a]">
                        {payment.lineName}
                      </span>
                      <span
                        className="font-retro text-[7px] px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: familyColor + "20",
                          color: familyColor,
                        }}
                      >
                        {familyName}
                      </span>
                    </div>
                    <p className="font-body text-xs text-[#818177] mt-0.5">
                      {DATE_FORMAT.format(payment.paymentDate)}
                      {payment.notes && ` — ${payment.notes}`}
                    </p>
                  </div>

                  {/* Amount */}
                  <CurrencyDisplay
                    amount={payment.amount}
                    size="sm"
                    className="text-[#21733d] shrink-0"
                  />

                  {/* Attachment button */}
                  {payment.attachmentUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveUrl(payment.attachmentUrl!)}
                      className="text-[#006d8c] hover:text-[#004e65] font-body text-base shrink-0 cursor-pointer hover:scale-110 transition-transform"
                      title="Ver comprobante"
                    >
                      📎
                    </button>
                  )}

                  {/* Delete */}
                  <form action={async () => { await deletePayment(String(payment.id)); }}>
                    <button
                      type="submit"
                      className="font-retro text-[7px] text-[#be2d06] hover:text-[#8c1f00] px-2 py-1 hover:bg-[#f95630]/10 rounded-lg transition-colors cursor-pointer"
                    >
                      BORRAR
                    </button>
                  </form>
                </li>
              );
            })}
          </ul>
        </PixelCard>
      )}

      {activeUrl && (
        <AttachmentModal url={activeUrl} onClose={() => setActiveUrl(null)} />
      )}
    </section>
  );
}
