import { describe, expect, it } from "vitest";
import { evaluateOpeningHours } from "./openingHours.js";

describe("evaluateOpeningHours", () => {
  const thursdayMorning = new Date(2026, 11, 17, 10, 0);

  it("evaluates opening periods and multiple intervals by local time", () => {
    expect(evaluateOpeningHours("Mo-Fr 09:00-12:00,13:00-17:00", thursdayMorning)).toBe("OPEN");
    expect(evaluateOpeningHours("Mo-Fr 09:00-12:00,13:00-17:00", new Date(2026, 11, 17, 12, 30))).toBe("CLOSED");
  });

  it("handles overnight schedules", () => {
    expect(evaluateOpeningHours("Mo-Fr 22:00-02:00", new Date(2026, 11, 17, 1, 0))).toBe("OPEN");
  });

  it("returns UNKNOWN for missing or invalid information", () => {
    expect(evaluateOpeningHours(null, thursdayMorning)).toBe("UNKNOWN");
    expect(evaluateOpeningHours("not a schedule", thursdayMorning)).toBe("UNKNOWN");
  });
});
