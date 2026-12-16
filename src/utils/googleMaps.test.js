import { describe, expect, it } from "vitest";
import { getGoogleMapsDirectionsUrl } from "./googleMaps.js";

describe("getGoogleMapsDirectionsUrl", () => {
  it("creates a Google Maps directions URL using shop coordinates", () => {
    expect(getGoogleMapsDirectionsUrl({ latitude: 51.5, longitude: -0.1 }))
      .toBe("https://www.google.com/maps/dir/?api=1&destination=51.5%2C-0.1");
  });
});
