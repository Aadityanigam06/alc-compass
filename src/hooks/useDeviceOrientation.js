import { useCallback, useEffect, useRef, useState } from "react";
import {
  getDeviceHeading,
  getScreenOrientationAngle
} from "../services/deviceOrientation.js";

const initialOrientation = {
  status: "preview",
  heading: null,
  error: null,
  canEnable: false
};

export default function useDeviceOrientation() {
  const [orientation, setOrientation] = useState(initialOrientation);
  const listeningRef = useRef(false);
  const timeoutRef = useRef(null);

  const handleOrientation = useCallback((event) => {
    const heading = getDeviceHeading(event, getScreenOrientationAngle());
    if (heading === null) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setOrientation({
      status: "live",
      heading,
      error: null,
      canEnable: true
    });
  }, []);

  const stopListening = useCallback(() => {
    if (typeof window === "undefined" || !listeningRef.current) return;
    window.removeEventListener("deviceorientation", handleOrientation);
    window.removeEventListener("deviceorientationabsolute", handleOrientation);
    listeningRef.current = false;
  }, [handleOrientation]);

  const startListening = useCallback(() => {
    if (typeof window === "undefined" || listeningRef.current) return;
    window.addEventListener("deviceorientation", handleOrientation, { passive: true });
    window.addEventListener("deviceorientationabsolute", handleOrientation, { passive: true });
    listeningRef.current = true;

    timeoutRef.current = setTimeout(() => {
      setOrientation((current) => (
        current.status === "live"
          ? current
          : { ...current, status: "preview", error: "No compass sensor data was received." }
      ));
    }, 4000);
  }, [handleOrientation]);

  const enableOrientation = useCallback(async () => {
    if (typeof window === "undefined" || !window.DeviceOrientationEvent) {
      setOrientation({
        status: "unavailable",
        heading: null,
        error: "Device orientation is unavailable.",
        canEnable: false
      });
      return;
    }

    setOrientation((current) => ({ ...current, status: "requesting", error: null }));

    try {
      if (typeof window.DeviceOrientationEvent.requestPermission === "function") {
        const permission = await window.DeviceOrientationEvent.requestPermission();
        if (permission !== "granted") {
          setOrientation({
            status: "preview",
            heading: null,
            error: "Compass permission was not granted.",
            canEnable: true
          });
          return;
        }
      }
      startListening();
    } catch {
      setOrientation({
        status: "preview",
        heading: null,
        error: "Compass permission could not be enabled.",
        canEnable: true
      });
    }
  }, [startListening]);

  useEffect(() => {
    const canEnable = typeof window !== "undefined" && Boolean(window.DeviceOrientationEvent);
    setOrientation((current) => ({ ...current, canEnable }));
    return () => {
      stopListening();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [stopListening]);

  return { ...orientation, enableOrientation };
}
