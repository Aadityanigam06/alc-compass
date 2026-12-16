import { describe, expect, it } from "vitest";
import { calculateDistance } from "./distance.js";

describe("calculateDistance", () => {
  it("calculates a Haversine distance in metres", () => {
    expect(calculateDistance(0, 0, 0, 1)).toBeCloseTo(111194.9, 0);
  });

  it("returns zero for identical coordinates", () => {
    expect(calculateDistance(51.5, -0.1, 51.5, -0.1)).toBe(0);
  });
});
