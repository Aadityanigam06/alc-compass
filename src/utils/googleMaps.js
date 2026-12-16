export function getGoogleMapsDirectionsUrl(shop) {
  const destination = `${shop.latitude},${shop.longitude}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}
