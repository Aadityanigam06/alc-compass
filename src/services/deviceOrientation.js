import { normalizeBearing } from "./bearing.js";

export function getDeviceHeading(event, screenAngle = 0) {
  if (Number.isFinite(event?.webkitCompassHeading)) {
    return normalizeBearing(event.webkitCompassHeading);
  }
  if (!Number.isFinite(event?.alpha)) return null;

  return normalizeBearing(360 - event.alpha + screenAngle);
}

export function getScreenOrientationAngle() {
  if (typeof window === "undefined") return 0;
  return Number.isFinite(window.screen?.orientation?.angle)
    ? window.screen.orientation.angle
    : Number.isFinite(window.orientation)
      ? window.orientation
      : 0;
}
