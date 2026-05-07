import type { ReactNode } from "react";

type BorderColor = "green" | "blue" | "gray";

interface PixelCardProps {
  children: ReactNode;
  borderColor?: BorderColor;
  className?: string;
}

const BORDER_CLASSES: Record<BorderColor, string> = {
  green: "border-[#21733d] pixel-shadow-green",
  blue:  "border-[#006d8c] pixel-shadow-blue",
  gray:  "border-[#babaaf] pixel-shadow-sm",
};

export function PixelCard({
  children,
  borderColor = "gray",
  className = "",
}: PixelCardProps) {
  return (
    <div
      className={`
        bg-white rounded-2xl p-6
        pixel-border ${BORDER_CLASSES[borderColor]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
