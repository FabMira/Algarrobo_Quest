import type { ButtonHTMLAttributes } from "react";

type Variant = "green" | "blue" | "danger" | "ghost";

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  green:
    "bg-[#21733d] hover:bg-[#0e6632] text-white border-[#0b6430] pixel-shadow-green hover:translate-y-[-2px] active:translate-y-0 active:shadow-none",
  blue:
    "bg-[#006d8c] hover:bg-[#004e65] text-white border-[#004e65] pixel-shadow-blue hover:translate-y-[-2px] active:translate-y-0 active:shadow-none",
  danger:
    "bg-[#be2d06] hover:bg-[#8c1f00] text-white border-[#8c1f00] hover:translate-y-[-2px] active:translate-y-0",
  ghost:
    "bg-transparent hover:bg-[#f5f5e6] text-[#21733d] border-[#babaaf] hover:border-[#21733d]",
};

export function PixelButton({
  variant = "green",
  className = "",
  children,
  ...props
}: PixelButtonProps) {
  return (
    <button
      {...props}
      className={`
        font-retro text-[9px] tracking-wide
        px-5 py-3 rounded-xl
        border-4 cursor-pointer
        transition-all duration-150
        disabled:opacity-50 disabled:cursor-not-allowed
        ${VARIANT_CLASSES[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}
