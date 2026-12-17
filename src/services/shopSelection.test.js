import { describe, expect, it } from "vitest";
import {
  initialShopSelection,
  SHOP_SELECTION_MODE,
  shopSelectionReducer
} from "./shopSelection.js";

const shops = [
  { id: "node/1" },
  { id: "node/2" },
  { id: "node/3" }
];

describe("shop selection", () => {
  it("automatically selects the nearest shop on the first successful fetch", () => {
    expect(
      shopSelectionReducer(initialShopSelection, { type: "shopsUpdated", shops })
    ).toEqual({
      mode: SHOP_SELECTION_MODE.AUTOMATIC,
      selectedShopId: "node/1"
    });
  });

  it("supports manual selection", () => {
    expect(
      shopSelectionReducer(initialShopSelection, {
        type: "selectShop",
        shopId: "node/2",
        shopIds: shops.map((shop) => shop.id)
      })
    ).toEqual({
      mode: SHOP_SELECTION_MODE.MANUAL,
      selectedShopId: "node/2"
    });
  });

  it("retains a manual selection across refreshes while it remains available", () => {
    const manualState = {
      mode: SHOP_SELECTION_MODE.MANUAL,
      selectedShopId: "node/2"
    };

    expect(
      shopSelectionReducer(manualState, {
        type: "shopsUpdated",
        shops: [{ id: "node/1" }, { id: "node/2" }]
      })
    ).toBe(manualState);
  });

  it("falls back to the nearest shop when a manual selection disappears", () => {
    const manualState = {
      mode: SHOP_SELECTION_MODE.MANUAL,
      selectedShopId: "node/2"
    };

    expect(
      shopSelectionReducer(manualState, {
        type: "shopsUpdated",
        shops: [{ id: "node/1" }, { id: "node/3" }]
      })
    ).toEqual({
      mode: SHOP_SELECTION_MODE.AUTOMATIC,
      selectedShopId: "node/1"
    });
  });

  it("clears the selection for empty results", () => {
    expect(
      shopSelectionReducer(
        { mode: SHOP_SELECTION_MODE.MANUAL, selectedShopId: "node/2" },
        { type: "shopsUpdated", shops: [] }
      )
    ).toEqual(initialShopSelection);
  });
});
