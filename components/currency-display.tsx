interface CurrencyDisplayProps {
  amount: number;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const SIZE_CLASSES = {
  sm: "text-sm",
  md: "text-lg",
  lg: "text-2xl",
  xl: "text-4xl",
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function CurrencyDisplay({
  amount,
  className = "",
  size = "md",
}: CurrencyDisplayProps) {
  return (
    <span className={`font-headline font-bold tabular-nums ${SIZE_CLASSES[size]} ${className}`}>
      {formatCurrency(amount)}
    </span>
  );
}
