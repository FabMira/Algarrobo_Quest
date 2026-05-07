import { calculateMonthlyPace, projectCompletionDate } from "../projections";

describe("calculateMonthlyPace", () => {
  it("returns totalPaid when elapsed time is < 0.1 months", () => {
    const now = new Date();
    const justNow = new Date(now.getTime() - 1000 * 60 * 60); // 1 hour ago
    expect(calculateMonthlyPace(5000, justNow, now)).toBe(5000);
  });

  it("returns average monthly pace over elapsed months", () => {
    const start = new Date("2024-01-01");
    const now = new Date("2024-07-01"); // ~6 months
    const pace = calculateMonthlyPace(6000, start, now);
    // 30.44 avg days/month approximation yields ~1003 for a calendar 6-month span
    expect(pace).toBeGreaterThan(950);
    expect(pace).toBeLessThan(1050);
  });

  it("returns 0 when totalPaid is 0", () => {
    const start = new Date("2024-01-01");
    const now = new Date("2024-06-01");
    expect(calculateMonthlyPace(0, start, now)).toBe(0);
  });
});

describe("projectCompletionDate", () => {
  it("returns null when pace is 0", () => {
    expect(projectCompletionDate(50000, 0, new Date())).toBeNull();
  });

  it("returns null when remaining is 0", () => {
    expect(projectCompletionDate(0, 1000, new Date())).toBeNull();
  });

  it("projects a future date based on pace", () => {
    const now = new Date("2024-01-01");
    // 12,000 remaining at 1,000/month = ~12 months
    const projected = projectCompletionDate(12000, 1000, now);
    expect(projected).not.toBeNull();
    expect(projected!.getFullYear()).toBe(2024);
    // Should be around December 2024 (within a month either way)
    const diffMonths =
      (projected!.getTime() - now.getTime()) / (1000 * 60 * 60 * 24 * 30.44);
    expect(diffMonths).toBeCloseTo(12, 0);
  });
});
