import { PixelCard } from "@/components/pixel-card";
import { ProgressBar } from "@/components/progress-bar";
import { CurrencyDisplay } from "@/components/currency-display";
import type { FamilySummary } from "@/lib/domain/types";
import { FAMILY_1 } from "@/lib/domain/types";

interface FamilyCardProps {
  summary: FamilySummary;
}

const MONTH_NAMES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

function formatProjectedDate(date: Date | null): string {
  if (!date) return "—";
  return `${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
}

export function FamilyCard({ summary }: FamilyCardProps) {
  const isFamily1 = summary.familyId === FAMILY_1;
  const borderColor = isFamily1 ? "green" : "blue";
  const accentColor = isFamily1 ? "#21733d" : "#006d8c";
  const progressVariant = isFamily1 ? "green" : "blue";

  return (
    <PixelCard
      borderColor={borderColor}
      className="hover:-translate-y-1 transition-transform duration-200"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="font-retro text-[8px] tracking-widest uppercase mb-1" style={{ color: accentColor }}>
            {isFamily1 ? "Familia 1" : "Familia 2"}
          </p>
          <h2 className="font-headline font-extrabold text-2xl text-[#1a1c1a] tracking-tight">
            {summary.familyName}
          </h2>
        </div>
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center font-retro text-lg text-white"
          style={{ backgroundColor: accentColor }}
        >
          {isFamily1 ? "🌿" : "⭐"}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="font-retro text-[7px] text-[#64655c] uppercase tracking-wider mb-1">
            Pagado
          </p>
          <CurrencyDisplay amount={summary.totalPaid} size="lg" className="text-[#1a1c1a]" />
        </div>
        <div>
          <p className="font-retro text-[7px] text-[#64655c] uppercase tracking-wider mb-1">
            Resto a Pagar
          </p>
          <CurrencyDisplay amount={summary.remainingAmount} size="lg" className="text-[#64655c]" />
        </div>
      </div>

      <div className="mb-6">
        <ProgressBar
          percentage={summary.percentageOfShare}
          variant={progressVariant}
          label="PROGRESO DE CUOTA"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-[#e9e9da]">
        <div>
          <p className="font-retro text-[7px] text-[#64655c] uppercase tracking-wider mb-1">
            Ritmo
          </p>
          <p className="font-headline font-semibold text-base text-[#373830]">
            <CurrencyDisplay amount={summary.monthlyPace} size="sm" className="text-[#373830]" />
            <span className="text-[#818177] text-xs font-body"> /mes</span>
          </p>
        </div>
        <div>
          <p className="font-retro text-[7px] text-[#64655c] uppercase tracking-wider mb-1">
            Fecha Estimada
          </p>
          <p className="font-headline font-semibold text-base text-[#373830]">
            {formatProjectedDate(summary.projectedCompletionDate)}
          </p>
        </div>
      </div>
    </PixelCard>
  );
}
