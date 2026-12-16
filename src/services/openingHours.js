import OpeningHours from "opening_hours";

export const OPENING_STATUS = Object.freeze({
  OPEN: "OPEN",
  CLOSED: "CLOSED",
  UNKNOWN: "UNKNOWN"
});

export function evaluateOpeningHours(expression, at = new Date()) {
  if (typeof expression !== "string" || !expression.trim()) return OPENING_STATUS.UNKNOWN;

  try {
    const openingHours = new OpeningHours(expression);
    if (openingHours.getUnknown(at)) return OPENING_STATUS.UNKNOWN;
    return openingHours.getState(at) ? OPENING_STATUS.OPEN : OPENING_STATUS.CLOSED;
  } catch {
    return OPENING_STATUS.UNKNOWN;
  }
}
