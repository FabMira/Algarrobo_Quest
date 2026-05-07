import Link from "next/link";
import { signOut } from "@/lib/actions/auth.actions";
import { PixelButton } from "@/components/pixel-button";

interface NavBarProps {
  currentPath?: string;
}

export function NavBar({ currentPath = "" }: NavBarProps) {
  const isDashboard = currentPath.startsWith("/dashboard");
  const isSettings = currentPath.startsWith("/settings");

  return (
    <nav className="sticky top-0 z-50 border-b-4 border-[#373830] bg-[#fefdf1] px-6 py-3">
      <div className="mx-auto max-w-7xl flex items-center gap-4">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2 mr-4">
          <span className="font-retro text-[9px] text-[#21733d] leading-tight">
            ⚔ El<br />Libro
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1 flex-1">
          <Link
            href="/dashboard"
            className={`font-retro text-[8px] px-4 py-2 transition-colors ${
              isDashboard
                ? "bg-[#21733d] text-[#fefdf1]"
                : "text-[#373830] hover:bg-[#e9e9da]"
            }`}
          >
            Panel
          </Link>
          <Link
            href="/settings"
            className={`font-retro text-[8px] px-4 py-2 transition-colors ${
              isSettings
                ? "bg-[#21733d] text-[#fefdf1]"
                : "text-[#373830] hover:bg-[#e9e9da]"
            }`}
          >
            Configuración
          </Link>
        </div>

        {/* Sign out */}
        <form action={signOut}>
          <PixelButton variant="ghost" type="submit" className="!text-[7px]">
            Salir
          </PixelButton>
        </form>
      </div>
    </nav>
  );
}
