import { afterEach, describe, expect, it, vi } from "vitest";
import { watchUserLocation } from "./locationService.js";

afterEach(() => vi.unstubAllGlobals());

describe("watchUserLocation", () => {
  it("uses browser watchPosition and maps the location fields", () => {
    let updatePosition;
    const geolocation = {
      watchPosition: vi.fn((success) => {
        updatePosition = success;
        return 12;
      }),
      clearWatch: vi.fn()
    };
    vi.stubGlobal("navigator", { geolocation });
    const onSuccess = vi.fn();
    const stop = watchUserLocation(onSuccess, vi.fn());
    updatePosition({ coords: { latitude: 1, longitude: 2, accuracy: 18 }, timestamp: 123 });

    expect(geolocation.watchPosition).toHaveBeenCalledWith(
      expect.any(Function),
      expect.any(Function),
      expect.objectContaining({ enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 })
    );
    expect(onSuccess).toHaveBeenCalledWith({ latitude: 1, longitude: 2, accuracy: 18, timestamp: 123 });
    stop();
    expect(geolocation.clearWatch).toHaveBeenCalledWith(12);
  });

  it("translates permission-denied errors for the interface", () => {
    let reportError;
    vi.stubGlobal("navigator", {
      geolocation: {
        watchPosition: vi.fn((_success, error) => {
          reportError = error;
          return 13;
        }),
        clearWatch: vi.fn()
      }
    });
    const onError = vi.fn();
    watchUserLocation(vi.fn(), onError);
    reportError({ code: 1 });

    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ code: "permission-denied" }));
  });
});
