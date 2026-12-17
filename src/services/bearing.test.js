import { describe, expect, it } from "vitest";
import {
  calculateInitialBearing,
  calculateRelativeBearing,
  calculateShortestBearingDelta
} from "./bearing.js";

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

describe("compass bearing helpers", () => {
  it("normalizes relative bearing to 0-360 degrees", () => {
    expect(calculateRelativeBearing(359, 5)).toBe(354);
    expect(calculateRelativeBearing(1, 359)).toBe(2);
  });

  it("uses the shortest delta across angle wraparound", () => {
    expect(calculateShortestBearingDelta(359, 1)).toBe(2);
    expect(calculateShortestBearingDelta(1, 359)).toBe(-2);
  });
});
