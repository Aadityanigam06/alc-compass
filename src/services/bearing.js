const toRadians = (degrees) => (degrees * Math.PI) / 180;
const toDegrees = (radians) => (radians * 180) / Math.PI;

export function calculateInitialBearing(latitude1, longitude1, latitude2, longitude2) {
  if (latitude1 === latitude2 && longitude1 === longitude2) return 0;

  const lat1 = toRadians(latitude1);
  const lat2 = toRadians(latitude2);
  const longitudeDelta = toRadians(longitude2 - longitude1);
  const y = Math.sin(longitudeDelta) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(longitudeDelta);

  return (toDegrees(Math.atan2(y, x)) + 360) % 360;
}
