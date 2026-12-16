import { calculateInitialBearing } from "./bearing.js";
import { calculateDistance } from "./distance.js";
import { evaluateOpeningHours, OPENING_STATUS } from "./openingHours.js";

export function deduplicateShops(shops) {
  const byId = new Map();
  for (const shop of shops) {
    if (shop?.id) byId.set(shop.id, shop);
  }
  return [...byId.values()];
}

export function filterAndSortShops(shops, location, radius, at = new Date()) {
  if (!location) return [];

  return deduplicateShops(shops)
    .map((shop) => {
      const distance = calculateDistance(location.latitude, location.longitude, shop.latitude, shop.longitude);
      const status = evaluateOpeningHours(shop.openingHours, at);

      return {
        ...shop,
        distance,
        bearing: calculateInitialBearing(location.latitude, location.longitude, shop.latitude, shop.longitude),
        isOpen: status === OPENING_STATUS.UNKNOWN ? null : status === OPENING_STATUS.OPEN,
        status
      };
    })
    .filter((shop) => shop.distance <= radius)
    .sort((shopA, shopB) => shopA.distance - shopB.distance);
}

export function groupShopsByStatus(shops) {
  return {
    open: shops.filter((shop) => shop.status === OPENING_STATUS.OPEN),
    closed: shops.filter((shop) => shop.status === OPENING_STATUS.CLOSED),
    unknown: shops.filter((shop) => shop.status === OPENING_STATUS.UNKNOWN),
    eligible: shops.filter((shop) => shop.status === OPENING_STATUS.OPEN)
  };
}
