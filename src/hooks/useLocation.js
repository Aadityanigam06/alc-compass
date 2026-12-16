import { useCallback, useEffect, useRef, useState } from "react";
import { watchUserLocation } from "../services/locationService.js";

const initialLocationState = {
  status: "idle",
  position: null,
  error: null
};

export default function useLocation() {
  const [location, setLocation] = useState(initialLocationState);
  const stopWatchingRef = useRef(null);

  const stopWatching = useCallback(() => {
    stopWatchingRef.current?.();
    stopWatchingRef.current = null;
  }, []);

  const requestLocation = useCallback(() => {
    stopWatching();
    setLocation((current) => ({ ...current, status: "requesting", error: null }));

    try {
      stopWatchingRef.current = watchUserLocation(
        (position) => setLocation({ status: "ready", position, error: null }),
        (error) => {
          stopWatching();
          setLocation({ status: "error", position: null, error });
        }
      );
    } catch (error) {
      setLocation({
        status: "error",
        position: null,
        error: { code: "unavailable", message: error.message || "Unable to get your location." }
      });
    }
  }, [stopWatching]);

  useEffect(() => stopWatching, [stopWatching]);

  return { location, requestLocation };
}
