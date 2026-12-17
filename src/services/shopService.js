import { normalizeShopElements } from "./shopNormalizer.js";

const OVERPASS_ENDPOINT = "https://ovp.dresel.systems/api-as/interpreter";
const REQUEST_TIMEOUT_MS = 25000;
const CACHE_DURATION_MS = 60000;
const MAX_ERROR_BODY_SNIPPET_LENGTH = 240;
const SUPPORTED_RADII = new Set([5000, 10000, 15000]);
const inFlightRequests = new Map();
const responseCache = new Map();

function getSafeErrorSnippet(body) {
  const snippet = body
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&(?:#\d+|#x[\da-f]+|[a-z][\da-z]+);/gi, " ")
    .replace(/\b\d+(?:\.\d+)?\b/g, "[redacted]")
    .replace(/\s+/g, " ")
    .trim();

  if (!snippet) return "No response body.";
  if (snippet.length <= MAX_ERROR_BODY_SNIPPET_LENGTH) return snippet;
  return `${snippet.slice(0, MAX_ERROR_BODY_SNIPPET_LENGTH)}…`;
}

export function buildOverpassQuery(latitude, longitude, radius) {
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    throw new TypeError("A valid latitude is required.");
  }
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    throw new TypeError("A valid longitude is required.");
  }
  if (!SUPPORTED_RADII.has(radius)) throw new RangeError("Unsupported search radius.");

  return `[out:json][timeout:20];(nwr(around:${radius},${latitude},${longitude})["shop"="alcohol"];nwr(around:${radius},${latitude},${longitude})["shop"="wine"];);out center tags;`;
}

export async function fetchNearbyShops({ latitude, longitude, radius = 5000 }) {
  const query = buildOverpassQuery(latitude, longitude, radius);
  const cacheKey = `${latitude.toFixed(5)}:${longitude.toFixed(5)}:${radius}`;
  const cached = responseCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION_MS) return cached.shops;

  if (inFlightRequests.has(cacheKey)) return inFlightRequests.get(cacheKey);

  const request = (async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      let response;
      try {
        response = await fetch(OVERPASS_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: new URLSearchParams({ data: query }),
          signal: controller.signal
        });
      } catch (error) {
        if (error.name === "AbortError") {
          throw new Error("OpenStreetMap search timed out. Please try again shortly.");
        }
        throw new Error("OpenStreetMap network request failed. Check your connection and try again.");
      }

      if (!response.ok) {
        let body = "Response body unavailable.";
        try {
          body = getSafeErrorSnippet(await response.text());
        } catch (error) {
          if (error.name === "AbortError") {
            throw new Error("OpenStreetMap search timed out. Please try again shortly.");
          }
        }
        const statusText = response.statusText || "No status text";
        throw new Error(
          `OpenStreetMap search failed (HTTP ${response.status} ${statusText}). Response: ${body}`
        );
      }

      let payload;
      try {
        payload = await response.json();
      } catch (error) {
        if (error.name === "AbortError") {
          throw new Error("OpenStreetMap search timed out. Please try again shortly.");
        }
        if (error instanceof TypeError) {
          throw new Error("OpenStreetMap network request failed. Check your connection and try again.");
        }
        throw new Error("OpenStreetMap returned an unreadable response.");
      }
      if (!payload || !Array.isArray(payload.elements)) {
        throw new Error("OpenStreetMap returned an invalid shop response.");
      }

      const shops = normalizeShopElements(payload.elements);
      responseCache.set(cacheKey, { shops, timestamp: Date.now() });
      return shops;
    } catch (error) {
      throw error;
    } finally {
      clearTimeout(timeoutId);
      inFlightRequests.delete(cacheKey);
    }
  })();

  inFlightRequests.set(cacheKey, request);
  return request;
}
