import { describe, expect, it } from "vitest";
import { calculateInitialBearing } from "./bearing.js";

describe("calculateInitialBearing", () => {
  it("calculates and normalizes initial bearings", () => {
    expect(calculateInitialBearing(0, 0, 1, 0)).toBeCloseTo(0);
    expect(calculateInitialBearing(0, 0, 0, 1)).toBeCloseTo(90);
    expect(calculateInitialBearing(0, 0, -1, 0)).toBeCloseTo(180);
    expect(calculateInitialBearing(0, 0, 0, -1)).toBeCloseTo(270);
  });

  it("returns zero for identical coordinates", () => {
    expect(calculateInitialBearing(20, 40, 20, 40)).toBe(0);
  });
});
