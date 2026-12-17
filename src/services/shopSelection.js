export const SHOP_SELECTION_MODE = Object.freeze({
  AUTOMATIC: "automatic",
  MANUAL: "manual"
});

export const initialShopSelection = {
  mode: SHOP_SELECTION_MODE.AUTOMATIC,
  selectedShopId: null
};

export function shopSelectionReducer(state, action) {
  switch (action.type) {
    case "shopsUpdated": {
      const nearestShop = action.shops[0];
      if (!nearestShop) return initialShopSelection;

      if (
        state.mode === SHOP_SELECTION_MODE.MANUAL &&
        action.shops.some((shop) => shop.id === state.selectedShopId)
      ) {
        return state;
      }

      return {
        mode: SHOP_SELECTION_MODE.AUTOMATIC,
        selectedShopId: nearestShop.id
      };
    }
    case "selectShop":
      if (!action.shopIds.includes(action.shopId)) return state;
      return {
        mode: SHOP_SELECTION_MODE.MANUAL,
        selectedShopId: action.shopId
      };
    case "useAutomatic":
      return {
        mode: SHOP_SELECTION_MODE.AUTOMATIC,
        selectedShopId: action.nearestShopId ?? null
      };
    default:
      return state;
  }
}
