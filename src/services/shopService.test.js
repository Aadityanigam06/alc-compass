import { afterEach, describe, expect, it, vi } from "vitest";
import { buildOverpassQuery, fetchNearbyShops } from "./shopService.js";

afterEach(() => vi.unstubAllGlobals());

describe("Overpass shop service", () => {
  it("builds a query for nodes, ways, and relations within the selected radius", () => {
    const query = buildOverpassQuery(51.5, -0.1, 10000);

    expect(query).toContain('nwr(around:10000,51.5,-0.1)["shop"="alcohol"]');
    expect(query).toContain('nwr(around:10000,51.5,-0.1)["shop"="wine"]');
    expect(query).toMatch(/^\[out:json\]\[timeout:20\];\(/);
    expect(query).toContain(";);out center tags;");
    expect(query).not.toContain("~");
    expect(query).toContain("out center tags");
  });

  it("deduplicates simultaneous requests and posts to the public API", async () => {
    const fetchMock = vi.fn(() => new Promise((resolve) => {
      setTimeout(() => resolve({
        ok: true,
        json: async () => ({ elements: [{ type: "node", id: 700001, lat: 10, lon: 10, tags: { shop: "wine" } }] })
      }), 5);
    }));
    vi.stubGlobal("fetch", fetchMock);
    const request = { latitude: 10, longitude: 10, radius: 5000 };

    const [first, second] = await Promise.all([fetchNearbyShops(request), fetchNearbyShops(request)]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][1].method).toBe("POST");
    expect(fetchMock.mock.calls[0][0]).toBe("https://ovp.dresel.systems/api-as/interpreter");
    expect(fetchMock.mock.calls[0][1].body.get("data")).toContain('["shop"="alcohol"]');
    expect(fetchMock.mock.calls[0][1].body.get("data")).toContain('["shop"="wine"]');
    expect(first).toEqual(second);
    expect(first[0].id).toBe("node/700001");
  });

  it("rejects malformed responses", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => ({}) })));

    await expect(fetchNearbyShops({ latitude: -10, longitude: 10, radius: 5000 }))
      .rejects.toThrow("invalid shop response");
  });

  it("includes HTTP status, status text, and a bounded safe response snippet", async () => {
    const body = `<html><body>Upstream issue at 51.12345, -0.12345 ${"detail ".repeat(60)}</body></html>`;
    vi.stubGlobal("fetch", vi.fn(async () => ({
      ok: false,
      status: 502,
      statusText: "Bad Gateway",
      text: async () => body
    })));

    let message;
    try {
      await fetchNearbyShops({ latitude: 12, longitude: 34, radius: 5000 });
    } catch (error) {
      message = error.message;
    }

    expect(message).toContain("HTTP 502 Bad Gateway");
    expect(message).toContain("Upstream issue at [redacted], -[redacted]");
    expect(message).not.toContain("51.12345");
    expect(message).not.toContain("-0.12345");
    expect(message.length).toBeLessThan(350);
  });

  it("distinguishes network errors from request timeouts", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => {
      throw new TypeError("fetch failed");
    }));
    await expect(fetchNearbyShops({ latitude: 13, longitude: 34, radius: 5000 }))
      .rejects.toThrow("network request failed");

    vi.stubGlobal("fetch", vi.fn(async () => {
      throw new DOMException("The operation was aborted", "AbortError");
    }));
    await expect(fetchNearbyShops({ latitude: 14, longitude: 34, radius: 5000 }))
      .rejects.toThrow("timed out");
  });
});
