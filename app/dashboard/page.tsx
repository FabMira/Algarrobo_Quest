import { Suspense } from "react";
import { headers } from "next/headers";
import { getDashboardData } from "@/lib/actions/dashboard.actions";
import { getPaymentLines } from "@/lib/actions/payment-line.actions";
import { NavBar } from "@/components/nav-bar";
import { GrandTotalHeader } from "./components/grand-total-header";
import { FamilyCard } from "./components/family-card";
import { PaymentLinesBreakdown } from "./components/payment-lines-breakdown";
import { RecentPayments } from "./components/recent-payments";
import { AddPaymentForm } from "./components/add-payment-form";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [data, lines] = await Promise.all([
    getDashboardData(),
    getPaymentLines(),
  ]);

  return (
    <div className="min-h-screen bg-[#fefdf1]">
      <NavBar currentPath="/dashboard" />

      <main className="mx-auto max-w-7xl px-4 py-8 space-y-10">
        {/* Grand Total Header */}
        <GrandTotalHeader
          grandTotal={data.grandTotal}
          totalPaid={data.totalPaid}
          overallPercentage={data.overallPercentage}
        />

        {/* Family Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Suspense fallback={<div className="font-retro text-[8px] text-[#818177] p-8 text-center">Loading...</div>}>
            <FamilyCard summary={data.family1Summary} />
          </Suspense>
          <Suspense fallback={<div className="font-retro text-[8px] text-[#818177] p-8 text-center">Loading...</div>}>
            <FamilyCard summary={data.family2Summary} />
          </Suspense>
        </div>

        {/* Payment Lines Breakdown */}
        <PaymentLinesBreakdown
          summaries={data.paymentLineSummaries}
          settings={data.settings}
        />

        {/* Recent Payments + Add Payment side by side on wide screens */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <RecentPayments
            payments={data.recentPayments}
            family1Name={data.settings.family1Name}
            family2Name={data.settings.family2Name}
          />
          <AddPaymentForm lines={lines} settings={data.settings} />
        </div>
      </main>
    </div>
  );
}
