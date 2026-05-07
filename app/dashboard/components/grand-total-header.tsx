import { ProgressBar } from "@/components/progress-bar";
import { CurrencyDisplay } from "@/components/currency-display";

interface GrandTotalHeaderProps {
  grandTotal: number;
  totalPaid: number;
  overallPercentage: number;
}

export function GrandTotalHeader({
  grandTotal,
  totalPaid,
  overallPercentage,
}: GrandTotalHeaderProps) {
  return (
    <header className="mb-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-6 gap-4">
        <div>
          <p className="font-retro text-[9px] text-[#21733d] tracking-widest uppercase mb-2">
            Misión Mundial: Adquisición de Tierras
          </p>
          <h1 className="font-headline font-extrabold text-5xl md:text-6xl text-[#1a1c1a] tracking-tight">
            El Claro Compartido
          </h1>
        </div>
        <div className="text-right shrink-0">
          <p className="font-retro text-[9px] text-[#64655c] mb-1">
            META TOTAL: <CurrencyDisplay amount={grandTotal} size="sm" />
          </p>
          <CurrencyDisplay amount={totalPaid} size="lg" className="text-[#21733d]" />
          <span className="font-headline text-xl text-[#64655c]">
            {" "}/ <CurrencyDisplay amount={grandTotal} size="md" className="text-[#64655c]" />
          </span>
        </div>
      </div>

      <ProgressBar
        percentage={overallPercentage}
        variant="green"
        label="PROGRESO GENERAL"
      />
    </header>
  );
}
