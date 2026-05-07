"use server";

import { getSettings } from "./settings.actions";
import { getPaymentLines } from "./payment-line.actions";
import { getAllPayments } from "./payment.actions";
import { calculateGrandTotal, calculateFamilyTotalPaidByLine, calculateProgressPercentage } from "@/lib/domain/payment-calculator";
import { buildFamilySummary } from "@/lib/domain/projections";
import { FAMILY_1, FAMILY_2 } from "@/lib/domain/types";
import type { DashboardData, PaymentLineSummary } from "@/lib/domain/types";

export async function getDashboardData(): Promise<DashboardData> {
  const [settings, lines, payments] = await Promise.all([
    getSettings(),
    getPaymentLines(),
    getAllPayments(),
  ]);

  const now = new Date();
  const grandTotal = calculateGrandTotal(lines);
  const totalPaid = payments.reduce((s, p) => s + p.amount, 0);
  const overallPercentage = calculateProgressPercentage(totalPaid, grandTotal);

  const family1Summary = buildFamilySummary(
    FAMILY_1,
    settings.family1Name,
    payments,
    lines,
    settings,
    now
  );

  const family2Summary = buildFamilySummary(
    FAMILY_2,
    settings.family2Name,
    payments,
    lines,
    settings,
    now
  );

  const lineNameMap = new Map(lines.map((l) => [String(l.id), l.name]));

  const paymentLineSummaries: PaymentLineSummary[] = lines.map((line) => {
    const lineId = String(line.id);
    const family1Paid = calculateFamilyTotalPaidByLine(payments, FAMILY_1, lineId);
    const family2Paid = calculateFamilyTotalPaidByLine(payments, FAMILY_2, lineId);
    const totalLinePaid = family1Paid + family2Paid;
    return {
      line,
      family1Paid,
      family2Paid,
      totalPaid: totalLinePaid,
      progressPercentage: calculateProgressPercentage(totalLinePaid, line.targetAmount),
    };
  });

  const recentPayments = payments.slice(0, 10).map((p) => ({
    ...p,
    lineName: lineNameMap.get(String(p.paymentLineId)) ?? "Unknown",
  }));

  return {
    settings,
    grandTotal,
    totalPaid,
    overallPercentage,
    family1Summary,
    family2Summary,
    paymentLineSummaries,
    recentPayments,
  };
}
