const toRadians = (degrees) => (degrees * Math.PI) / 180;
const toDegrees = (radians) => (radians * 180) / Math.PI;

export function normalizeBearing(bearing) {
  return ((bearing % 360) + 360) % 360;
}

export function calculateInitialBearing(latitude1, longitude1, latitude2, longitude2) {
  if (latitude1 === latitude2 && longitude1 === longitude2) return 0;

  const lat1 = toRadians(latitude1);
  const lat2 = toRadians(latitude2);
  const longitudeDelta = toRadians(longitude2 - longitude1);
  const y = Math.sin(longitudeDelta) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(longitudeDelta);

  return normalizeBearing(toDegrees(Math.atan2(y, x)));
}

export function calculateRelativeBearing(targetBearing, deviceHeading) {
  return normalizeBearing(targetBearing - deviceHeading);
}

export function calculateShortestBearingDelta(currentBearing, targetBearing) {
  const delta = normalizeBearing(targetBearing - currentBearing);
  return delta > 180 ? delta - 360 : delta;
}
