import { describe, expect, it } from "vitest";
import { normalizeShopElement } from "./shopNormalizer.js";

describe("normalizeShopElement", () => {
  it("normalizes node coordinates and extracts tags and address", () => {
    const shop = normalizeShopElement({
      type: "node",
      id: 123,
      lat: 51.5,
      lon: -0.1,
      tags: { name: "Bottle Shop", shop: "alcohol", "addr:street": "High Street", "addr:city": "London" }
    });

    expect(shop).toMatchObject({
      id: "node/123",
      osmType: "node",
      osmId: 123,
      name: "Bottle Shop",
      latitude: 51.5,
      longitude: -0.1,
      address: "High Street, London",
      openingHours: null,
      status: "UNKNOWN",
      tags: { shop: "alcohol" }
    });
  });

  it("uses center coordinates for ways and relations", () => {
    expect(normalizeShopElement({ type: "way", id: 2, center: { lat: 1, lon: 2 } }).latitude).toBe(1);
    expect(normalizeShopElement({ type: "relation", id: 3, center: { lat: 3, lon: 4 } }).longitude).toBe(4);
  });

  it("rejects missing and out-of-range coordinates", () => {
    expect(normalizeShopElement({ type: "node", id: 1, lat: 91, lon: 0 })).toBeNull();
    expect(normalizeShopElement({ type: "way", id: 2, center: { lat: 0, lon: Infinity } })).toBeNull();
    expect(normalizeShopElement({ type: "relation", id: 3 })).toBeNull();
  });

  it("handles absent tags and names", () => {
    expect(normalizeShopElement({ type: "node", id: 4, lat: 0, lon: 0 })).toMatchObject({
      name: "Unnamed shop",
      address: null,
      openingHours: null,
      tags: {}
    });
  });
});
