import type { InputHTMLAttributes } from "react";

interface PixelInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function PixelInput({ label, error, className = "", ...props }: PixelInputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="font-retro text-[8px] text-[#64655c] uppercase tracking-wider">
          {label}
        </label>
      )}
      <input
        {...props}
        className={`
          w-full border-2 rounded-lg px-4 py-3
          font-body text-sm text-[#373830] bg-[#fefdf1]
          focus:outline-none focus:border-[#21733d]
          transition-colors placeholder:text-[#babaaf]
          ${error ? "border-[#be2d06]" : "border-[#babaaf]"}
          ${className}
        `}
      />
      {error && (
        <p className="font-retro text-[7px] text-[#be2d06]">{error}</p>
      )}
    </div>
  );
}
