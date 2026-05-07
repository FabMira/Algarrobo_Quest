type ColorVariant = "green" | "blue" | "amber";

interface ProgressBarProps {
  percentage: number;
  variant?: ColorVariant;
  label?: string;
  showPercent?: boolean;
}

const TRACK_COLORS: Record<ColorVariant, string> = {
  green: "bg-[#abfeba]",
  blue:  "bg-[#8edcff]",
  amber: "bg-[#ffe0b0]",
};

const FILL_COLORS: Record<ColorVariant, string> = {
  green: "bg-[#21733d]",
  blue:  "bg-[#006d8c]",
  amber: "bg-[#a85700]",
};

const SHADOW_COLORS: Record<ColorVariant, string> = {
  green: "shadow-[0_4px_0px_#0b6430]",
  blue:  "shadow-[0_4px_0px_#004e65]",
  amber: "shadow-[0_4px_0px_#7a3c00]",
};

export function ProgressBar({
  percentage,
  variant = "green",
  label,
  showPercent = true,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, percentage));

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && (
            <span className="font-retro text-[8px] text-[#64655c] uppercase tracking-wider">
              {label}
            </span>
          )}
          {showPercent && (
            <span className="font-retro text-[8px] text-[#373830]">
              {clamped.toFixed(1)}%
            </span>
          )}
        </div>
      )}
      <div
        className={`
          w-full h-6 rounded-lg overflow-hidden border-2 border-[#babaaf]
          ${TRACK_COLORS[variant]} ${SHADOW_COLORS[variant]}
        `}
      >
        <div
          className={`h-full rounded-md progress-bar-fill transition-all duration-700 ${FILL_COLORS[variant]}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
