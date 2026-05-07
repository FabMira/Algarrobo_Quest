import { getSettings } from "@/lib/actions/settings.actions";
import { getPaymentLines } from "@/lib/actions/payment-line.actions";
import { NavBar } from "@/components/nav-bar";
import { FamilyNamesForm } from "./components/family-names-form";
import { PaymentLinesManager } from "./components/payment-lines-manager";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const [settings, lines] = await Promise.all([
    getSettings(),
    getPaymentLines(),
  ]);

  return (
    <div className="min-h-screen bg-[#fefdf1]">
      <NavBar currentPath="/settings" />

      <main className="mx-auto max-w-3xl px-4 py-8 space-y-8">
        <div>
          <h1 className="font-retro text-sm text-[#373830] mb-1">Configuración del Gremio</h1>
          <p className="font-body text-sm text-[#818177]">Configurá los nombres de familia y las líneas de pago.</p>
        </div>

        <FamilyNamesForm settings={settings} />
        <PaymentLinesManager lines={lines} />
      </main>
    </div>
  );
}
