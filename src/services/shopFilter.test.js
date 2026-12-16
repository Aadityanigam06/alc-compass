import { describe, expect, it } from "vitest";
import { deduplicateShops, filterAndSortShops, groupShopsByStatus } from "./shopFilter.js";

const userLocation = { latitude: 0, longitude: 0 };
const shops = [
  { id: "node/1", latitude: 0, longitude: 0.02, openingHours: null },
  { id: "node/2", latitude: 0, longitude: 0.01, openingHours: "24/7" },
  { id: "node/3", latitude: 0, longitude: 1, openingHours: "24/7" }
];

describe("shop filtering", () => {
  it("deduplicates shops by OSM element identifier", () => {
    expect(deduplicateShops([shops[0], { ...shops[0], name: "Updated" }])).toHaveLength(1);
  });

  it("filters by radius, calculates derived values, and sorts by distance", () => {
    const results = filterAndSortShops(shops, userLocation, 3000, new Date(2026, 11, 17, 10));

    expect(results.map((shop) => shop.id)).toEqual(["node/2", "node/1"]);
    expect(results[0].distance).toBeGreaterThan(0);
    expect(results[0].bearing).toBeCloseTo(90);
    expect(results[0].status).toBe("OPEN");
  });

  it("groups open, closed, and unknown shops", () => {
    const results = filterAndSortShops([
      { id: "a", latitude: 0, longitude: 0, openingHours: "24/7" },
      { id: "b", latitude: 0, longitude: 0, openingHours: "Mo 00:00-00:01" },
      { id: "c", latitude: 0, longitude: 0, openingHours: null }
    ], userLocation, 500, new Date(2026, 11, 17, 10));
    const groups = groupShopsByStatus(results);

    expect(groups.open).toHaveLength(1);
    expect(groups.closed).toHaveLength(1);
    expect(groups.unknown).toHaveLength(1);
    expect(groups.eligible).toEqual(groups.open);
  });
});
