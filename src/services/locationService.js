const LOCATION_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 15000,
  maximumAge: 10000
};

export function watchUserLocation(onSuccess, onError) {
  if (typeof navigator === "undefined" || !navigator.geolocation) {
    onError({ code: "unsupported", message: "Location is not supported by this browser." });
    return () => {};
  }

  const watchId = navigator.geolocation.watchPosition(
    (position) => {
      onSuccess({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: position.timestamp
      });
    },
    (error) => {
      const errors = {
        1: { code: "permission-denied", message: "Location permission was denied. Allow location access and try again." },
        2: { code: "unavailable", message: "Your location is currently unavailable. Check your device settings and retry." },
        3: { code: "timeout", message: "Finding your location took too long. Please try again." }
      };
      onError(errors[error.code] ?? { code: "unknown", message: "Unable to get your location. Please try again." });
    },
    LOCATION_OPTIONS
  );

  return () => navigator.geolocation.clearWatch(watchId);
}
