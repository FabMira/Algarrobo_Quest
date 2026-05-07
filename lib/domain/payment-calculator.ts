import type { FamilyId, Payment, PaymentLine } from "./types";

export function calculateGrandTotal(lines: PaymentLine[]): number {
  return lines.reduce((sum, line) => sum + line.targetAmount, 0);
}

export function calculateFamilyTarget(grandTotal: number): number {
  return grandTotal / 2;
}

export function calculateFamilyTotalPaid(
  payments: Payment[],
  familyId: FamilyId
): number {
  return payments
    .filter((p) => p.familyId === familyId)
    .reduce((sum, p) => sum + p.amount, 0);
}

export function calculateFamilyTotalPaidByLine(
  payments: Payment[],
  familyId: FamilyId,
  lineId: string
): number {
  return payments
    .filter((p) => p.familyId === familyId && p.paymentLineId === lineId)
    .reduce((sum, p) => sum + p.amount, 0);
}

export function calculateProgressPercentage(
  paid: number,
  target: number
): number {
  if (target <= 0) return 0;
  return Math.min(100, Math.max(0, (paid / target) * 100));
}

export function calculateRemainingAmount(paid: number, target: number): number {
  return Math.max(0, target - paid);
}
