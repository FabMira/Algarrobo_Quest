// Branded primitive types for type-safe IDs
declare const __brand: unique symbol;
type Brand<T, B> = T & { [__brand]: B };

export type FamilyId = Brand<string, "FamilyId">;
export type PaymentLineId = Brand<string, "PaymentLineId">;
export type PaymentId = Brand<string, "PaymentId">;

export const FAMILY_1 = "1" as FamilyId;
export const FAMILY_2 = "2" as FamilyId;
export const FAMILY_IDS: FamilyId[] = [FAMILY_1, FAMILY_2];

export interface FamilySettings {
  id: "settings";
  family1Name: string;
  family2Name: string;
  startDate: Date;
}

export interface PaymentLine {
  id: PaymentLineId;
  name: string;
  targetAmount: number; // in dollars (decimal)
  createdAt: Date;
}

export interface Payment {
  id: PaymentId;
  paymentLineId: PaymentLineId;
  familyId: FamilyId;
  amount: number; // in dollars (decimal)
  paymentDate: Date;
  notes?: string;
  attachmentUrl?: string;
  createdBy: string;
  createdAt: Date;
}

export interface FamilySummary {
  familyId: FamilyId;
  familyName: string;
  totalPaid: number;
  target: number; // grandTotal / 2
  percentageOfShare: number; // 0–100
  remainingAmount: number;
  monthlyPace: number;
  projectedCompletionDate: Date | null;
}

export interface PaymentLineSummary {
  line: PaymentLine;
  family1Paid: number;
  family2Paid: number;
  totalPaid: number;
  progressPercentage: number;
}

export interface DashboardData {
  settings: FamilySettings;
  grandTotal: number;
  totalPaid: number;
  overallPercentage: number;
  family1Summary: FamilySummary;
  family2Summary: FamilySummary;
  paymentLineSummaries: PaymentLineSummary[];
  recentPayments: (Payment & { lineName: string })[];
}
