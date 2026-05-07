import {
  calculateFamilyTotalPaid,
  calculateFamilyTotalPaidByLine,
  calculateGrandTotal,
  calculateProgressPercentage,
  calculateRemainingAmount,
} from "../payment-calculator";
import type { Payment, PaymentLine } from "../types";
import { FAMILY_1, FAMILY_2 } from "../types";

const makeLine = (id: string, targetAmount: number): PaymentLine =>
  ({
    id: id as PaymentLine["id"],
    name: `Line ${id}`,
    targetAmount,
    createdAt: new Date(),
  });

const makePayment = (
  id: string,
  familyId: Payment["familyId"],
  lineId: string,
  amount: number
): Payment =>
  ({
    id: id as Payment["id"],
    paymentLineId: lineId as Payment["paymentLineId"],
    familyId,
    amount,
    paymentDate: new Date(),
    createdBy: "user-1",
    createdAt: new Date(),
  });

describe("calculateGrandTotal", () => {
  it("returns 0 for empty lines", () => {
    expect(calculateGrandTotal([])).toBe(0);
  });

  it("returns targetAmount for a single line", () => {
    expect(calculateGrandTotal([makeLine("a", 50000)])).toBe(50000);
  });

  it("sums all line targets", () => {
    expect(
      calculateGrandTotal([makeLine("a", 50000), makeLine("b", 100000)])
    ).toBe(150000);
  });
});

describe("calculateFamilyTotalPaid", () => {
  const payments = [
    makePayment("p1", FAMILY_1, "line-1", 1000),
    makePayment("p2", FAMILY_1, "line-1", 500),
    makePayment("p3", FAMILY_2, "line-1", 2000),
  ];

  it("sums only the given family payments", () => {
    expect(calculateFamilyTotalPaid(payments, FAMILY_1)).toBe(1500);
    expect(calculateFamilyTotalPaid(payments, FAMILY_2)).toBe(2000);
  });

  it("returns 0 when no payments exist", () => {
    expect(calculateFamilyTotalPaid([], FAMILY_1)).toBe(0);
  });
});

describe("calculateFamilyTotalPaidByLine", () => {
  const payments = [
    makePayment("p1", FAMILY_1, "line-1", 1000),
    makePayment("p2", FAMILY_1, "line-2", 300),
    makePayment("p3", FAMILY_2, "line-1", 2000),
  ];

  it("filters by both family and line", () => {
    expect(calculateFamilyTotalPaidByLine(payments, FAMILY_1, "line-1")).toBe(1000);
    expect(calculateFamilyTotalPaidByLine(payments, FAMILY_1, "line-2")).toBe(300);
    expect(calculateFamilyTotalPaidByLine(payments, FAMILY_2, "line-2")).toBe(0);
  });
});

describe("calculateProgressPercentage", () => {
  it("returns 0 when target is 0", () => {
    expect(calculateProgressPercentage(500, 0)).toBe(0);
  });

  it("returns correct percentage", () => {
    expect(calculateProgressPercentage(50, 100)).toBe(50);
  });

  it("clamps to 100 when overpaid", () => {
    expect(calculateProgressPercentage(150, 100)).toBe(100);
  });

  it("clamps to 0 for negative values", () => {
    expect(calculateProgressPercentage(-10, 100)).toBe(0);
  });
});

describe("calculateRemainingAmount", () => {
  it("returns difference when paid < target", () => {
    expect(calculateRemainingAmount(30000, 50000)).toBe(20000);
  });

  it("returns 0 when fully paid", () => {
    expect(calculateRemainingAmount(50000, 50000)).toBe(0);
  });

  it("never returns negative", () => {
    expect(calculateRemainingAmount(60000, 50000)).toBe(0);
  });
});
