import { describe, expect, it } from "vitest";
import { getDeviceHeading } from "./deviceOrientation.js";

describe("getDeviceHeading", () => {
  it("uses iOS compass heading when available", () => {
    expect(getDeviceHeading({ webkitCompassHeading: 350 })).toBe(350);
  });

  it("converts Android alpha to a normalized compass heading", () => {
    expect(getDeviceHeading({ alpha: 270 }, 0)).toBe(90);
    expect(getDeviceHeading({ alpha: 270 }, 90)).toBe(180);
  });

  it("returns null when no heading is available", () => {
    expect(getDeviceHeading({})).toBeNull();
  });
});
