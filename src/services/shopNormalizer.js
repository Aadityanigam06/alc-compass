const validCoordinate = (value, min, max) =>
  typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;

function extractAddress(tags) {
  if (tags["addr:full"]) return tags["addr:full"];

  const street = [tags["addr:housenumber"], tags["addr:street"]].filter(Boolean).join(" ");
  const addressParts = [
    street,
    tags["addr:unit"],
    tags["addr:suburb"] || tags["addr:district"],
    tags["addr:city"] || tags["addr:town"] || tags["addr:village"],
    tags["addr:postcode"],
    tags["addr:state"],
    tags["addr:country"]
  ].filter(Boolean);

  return addressParts.length ? addressParts.join(", ") : null;
}

export function normalizeShopElement(element) {
  if (!element || !["node", "way", "relation"].includes(element.type) || !Number.isInteger(element.id)) {
    return null;
  }

  const latitude = element.type === "node" ? element.lat : element.center?.lat;
  const longitude = element.type === "node" ? element.lon : element.center?.lon;
  if (!validCoordinate(latitude, -90, 90) || !validCoordinate(longitude, -180, 180)) return null;

  const tags = element.tags && typeof element.tags === "object" && !Array.isArray(element.tags)
    ? element.tags
    : {};

  return {
    id: `${element.type}/${element.id}`,
    osmType: element.type,
    osmId: element.id,
    name: typeof tags.name === "string" && tags.name.trim() ? tags.name.trim() : "Unnamed shop",
    latitude,
    longitude,
    address: extractAddress(tags),
    openingHours: typeof tags.opening_hours === "string" ? tags.opening_hours : null,
    tags,
    distance: null,
    bearing: null,
    isOpen: null,
    status: "UNKNOWN"
  };
}

export function normalizeShopElements(elements) {
  return elements.map(normalizeShopElement).filter(Boolean);
}
