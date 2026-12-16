import { createContext, useContext, useMemo, useState } from "react";

const AppContext = createContext(undefined);

const initialState = {
  locationStatus: "idle",
  heading: null
};

export function AppProvider({ children }) {
  const [appState, setAppState] = useState(initialState);
  const value = useMemo(() => ({ appState, setAppState }), [appState]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }

  return context;
}
