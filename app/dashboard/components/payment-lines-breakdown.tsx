import { PixelCard } from "@/components/pixel-card";
import { ProgressBar } from "@/components/progress-bar";
import { CurrencyDisplay } from "@/components/currency-display";
import type { PaymentLineSummary, FamilySettings } from "@/lib/domain/types";

interface PaymentLinesBreakdownProps {
  summaries: PaymentLineSummary[];
  settings: FamilySettings;
}

export function PaymentLinesBreakdown({ summaries, settings }: PaymentLinesBreakdownProps) {
  if (summaries.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="font-retro text-[10px] text-[#21733d] uppercase tracking-widest mb-4">
        Líneas de Pago
      </h2>
      <div className="flex flex-col gap-4">
        {summaries.map(({ line, family1Paid, family2Paid, totalPaid, progressPercentage }) => (
          <PixelCard key={String(line.id)} borderColor="gray" className="!p-5">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-headline font-bold text-lg text-[#1a1c1a] truncate">
                    {line.name}
                  </h3>
                  <span className="font-body text-sm text-[#64655c] ml-4 shrink-0">
                    <CurrencyDisplay amount={totalPaid} size="sm" /> /{" "}
                    <CurrencyDisplay amount={line.targetAmount} size="sm" className="text-[#818177]" />
                  </span>
                </div>
                <ProgressBar
                  percentage={progressPercentage}
                  variant="green"
                  showPercent={false}
                />
              </div>

              <div className="flex gap-6 md:gap-8 shrink-0">
                <div className="text-center">
                  <p className="font-retro text-[7px] text-[#21733d] uppercase tracking-wider mb-1">
                    {settings.family1Name}
                  </p>
                  <CurrencyDisplay amount={family1Paid} size="sm" className="text-[#373830]" />
                </div>
                <div className="text-center">
                  <p className="font-retro text-[7px] text-[#006d8c] uppercase tracking-wider mb-1">
                    {settings.family2Name}
                  </p>
                  <CurrencyDisplay amount={family2Paid} size="sm" className="text-[#373830]" />
                </div>
              </div>
            </div>
          </PixelCard>
        ))}
      </div>
    </section>
  );
}
