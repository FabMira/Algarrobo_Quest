import type { FamilyId, FamilySettings, FamilySummary, Payment, PaymentLine } from "./types";
import {
  calculateFamilyTarget,
  calculateFamilyTotalPaid,
  calculateProgressPercentage,
  calculateRemainingAmount,
} from "./payment-calculator";

export function calculateMonthlyPace(
  totalPaid: number,
  startDate: Date,
  currentDate: Date
): number {
  const msPerMonth = 1000 * 60 * 60 * 24 * 30.44;
  const monthsElapsed = (currentDate.getTime() - startDate.getTime()) / msPerMonth;
  if (monthsElapsed < 0.1) return totalPaid;
  return totalPaid / monthsElapsed;
}

export function projectCompletionDate(
  remaining: number,
  monthlyPace: number,
  currentDate: Date
): Date | null {
  if (monthlyPace <= 0 || remaining <= 0) return null;
  const monthsLeft = remaining / monthlyPace;
  const msPerMonth = 1000 * 60 * 60 * 24 * 30.44;
  return new Date(currentDate.getTime() + monthsLeft * msPerMonth);
}

export function buildFamilySummary(
  familyId: FamilyId,
  familyName: string,
  payments: Payment[],
  lines: PaymentLine[],
  settings: FamilySettings,
  currentDate: Date
): FamilySummary {
  const grandTotal = lines.reduce((s, l) => s + l.targetAmount, 0);
  const target = calculateFamilyTarget(grandTotal);
  const totalPaid = calculateFamilyTotalPaid(payments, familyId);
  const percentageOfShare = calculateProgressPercentage(totalPaid, target);
  const remainingAmount = calculateRemainingAmount(totalPaid, target);
  const monthlyPace = calculateMonthlyPace(totalPaid, settings.startDate, currentDate);
  const projectedCompletionDate = projectCompletionDate(remainingAmount, monthlyPace, currentDate);

  return {
    familyId,
    familyName,
    totalPaid,
    target,
    percentageOfShare,
    remainingAmount,
    monthlyPace,
    projectedCompletionDate,
  };
}
