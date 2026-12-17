import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { calculateDistance } from "../services/distance.js";
import { filterAndSortShops, groupShopsByStatus } from "../services/shopFilter.js";
import { fetchNearbyShops } from "../services/shopService.js";
import {
  initialShopSelection,
  shopSelectionReducer
} from "../services/shopSelection.js";

const initialState = { shops: [], loading: false, error: null, outdated: false };

export default function useShops(location, radius) {
  const [state, setState] = useState(initialState);
  const lastSuccessfulLocationRef = useRef(null);
  const lastSuccessfulRadiusRef = useRef(null);
  const lastAttemptedRadiusRef = useRef(null);
  const requestInProgressRef = useRef(false);
  const isMountedRef = useRef(true);
  const [selection, dispatchSelection] = useReducer(
    shopSelectionReducer,
    initialShopSelection
  );

  const refresh = useCallback(async (force = false) => {
    const position = location?.status === "ready" ? location.position : null;
    if (!position) return;
    if (requestInProgressRef.current) return;
    if (!force && lastAttemptedRadiusRef.current === radius) return;

    requestInProgressRef.current = true;
    lastAttemptedRadiusRef.current = radius;
    setState((current) => ({ ...current, loading: true, error: null }));

    try {
      const newShops = await fetchNearbyShops({
        latitude: position.latitude,
        longitude: position.longitude,
        radius
      });
      if (!isMountedRef.current) return;
      lastSuccessfulLocationRef.current = { latitude: position.latitude, longitude: position.longitude };
      lastSuccessfulRadiusRef.current = radius;
      setState((current) => ({
        shops: [...new Map([...current.shops, ...newShops].map((shop) => [shop.id, shop])).values()],
        loading: false,
        error: null,
        outdated: false
      }));
    } catch (error) {
      if (!isMountedRef.current) return;
      setState((current) => ({ ...current, loading: false, error: error.message, outdated: current.shops.length > 0 }));
    } finally {
      requestInProgressRef.current = false;
    }
  }, [location?.position, location?.status, radius]);

  useEffect(() => {
    const position = location?.status === "ready" ? location.position : null;
    if (!position) return;

    const lastSuccessfulLocation = lastSuccessfulLocationRef.current;
    if (lastSuccessfulLocation) {
      const movedOutsideRefreshThreshold = calculateDistance(
        lastSuccessfulLocation.latitude,
        lastSuccessfulLocation.longitude,
        position.latitude,
        position.longitude
      ) >= 500;
      if (movedOutsideRefreshThreshold) {
        setState((current) => ({ ...current, outdated: true }));
      }
    }

    const initialRequest = !lastSuccessfulLocation && lastAttemptedRadiusRef.current === null;
    const radiusChanged = radius !== lastSuccessfulRadiusRef.current && radius !== lastAttemptedRadiusRef.current;
    if (initialRequest || radiusChanged) void refresh();
  }, [location?.position, location?.status, radius, refresh, state.loading]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const intervalId = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(intervalId);
  }, []);
  const shops = useMemo(
    () => filterAndSortShops(state.shops, location?.position, radius, now),
    [state.shops, location?.position, location?.status, radius, now]
  );
  const groups = useMemo(() => groupShopsByStatus(shops), [shops]);
  const selectedShop = useMemo(
    () => shops.find((shop) => shop.id === selection.selectedShopId) ?? null,
    [shops, selection.selectedShopId]
  );

  useEffect(() => {
    dispatchSelection({ type: "shopsUpdated", shops });
  }, [shops]);

  const selectShop = useCallback((shopId) => {
    dispatchSelection({
      type: "selectShop",
      shopId,
      shopIds: shops.map((shop) => shop.id)
    });
  }, [shops]);

  const useAutomaticSelection = useCallback(() => {
    dispatchSelection({
      type: "useAutomatic",
      nearestShopId: shops[0]?.id ?? null
    });
  }, [shops]);

  return {
    ...state,
    shops,
    groups,
    selectedShop,
    selectionMode: selection.mode,
    selectShop,
    useAutomaticSelection,
    refresh: () => refresh(true)
  };
}
