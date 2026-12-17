import { createContext, useContext, useMemo, useState } from "react";
import useDeviceOrientation from "../hooks/useDeviceOrientation.js";
import useLocation from "../hooks/useLocation.js";
import useShops from "../hooks/useShops.js";

const AppContext = createContext(undefined);
const DEFAULT_RADIUS = 5000;

const initialState = {
  locationStatus: "idle"
};

export function AppProvider({ children }) {
  const [appState, setAppState] = useState(initialState);
  const [radius, setRadius] = useState(DEFAULT_RADIUS);
  const { location, requestLocation } = useLocation();
  const shopState = useShops(location, radius);
  const orientation = useDeviceOrientation();
  const visibleAppState = useMemo(
    () => ({ ...appState, locationStatus: location.status }),
    [appState, location.status]
  );
  const value = useMemo(
    () => ({
      appState: visibleAppState,
      setAppState,
      location,
      requestLocation,
      radius,
      setRadius,
      shopState,
      orientation
    }),
    [visibleAppState, location, requestLocation, radius, shopState, orientation]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }

  return context;
}
