import { StoreIcon } from "../../components/Icons.jsx";
import { useAppContext } from "../../context/AppContext.jsx";
import SearchRadiusSelector from "./SearchRadiusSelector.jsx";
import ShopCard from "./ShopCard.jsx";

export default function NearbyShops() {
  const { location, radius, setRadius, shopState } = useAppContext();
  const hasLocation = location.status === "ready" && Boolean(location.position);

  return (
    <section className="panel-card p-5 sm:p-6" aria-labelledby="shops-title">
      <div className="flex items-center justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="small-icon-tile">
            <StoreIcon width={18} height={18} aria-hidden="true" />
          </span>
          <div>
            <h2 id="shops-title" className="text-sm font-medium text-stone-100">
              Nearby shops
            </h2>
            <p className="mt-1 text-xs text-stone-500">Alcohol and wine shops nearby</p>
          </div>
        </div>
        <SearchRadiusSelector value={radius} onChange={setRadius} />
      </div>
      {shopState.outdated && (
        <p className="mt-4 rounded-lg border border-amber-300/10 bg-amber-300/[0.04] px-3 py-2 text-xs text-amber-200/80">
          These results may be outdated based on your movement.
        </p>
      )}
      {shopState.error && (
        <p className="mt-4 rounded-lg border border-rose-300/10 bg-rose-300/[0.04] px-3 py-2 text-xs leading-5 text-rose-200" role="alert">
          {shopState.error} Existing results are kept when available.
        </p>
      )}
      {shopState.loading && (
        <p className="mt-4 text-xs text-stone-400" role="status">Searching OpenStreetMap…</p>
      )}
      {hasLocation && shopState.shops.length > 0 && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-white/[0.07] px-3 py-2 text-xs">
          <span className="text-stone-400">
            {shopState.selectionMode === "manual" ? "Manually selected destination" : "Automatic nearest-shop destination"}
          </span>
          {shopState.selectionMode === "manual" && (
            <button
              className="text-emerald-200 hover:text-emerald-100"
              type="button"
              onClick={shopState.useAutomaticSelection}
            >
              Use nearest
            </button>
          )}
        </div>
      )}
      {!hasLocation ? (
        <div className="empty-shops mt-5">
          <span className="empty-orbit" aria-hidden="true"><StoreIcon width={17} height={17} /></span>
          <p className="mt-3 text-sm text-stone-300">Connect your location to discover shops</p>
          <p className="mt-1 text-xs text-stone-500">Allow location access to search OpenStreetMap</p>
        </div>
      ) : shopState.shops.length > 0 ? (
        <div className="mt-4 grid max-h-[440px] gap-2 overflow-y-auto pr-1">
          {shopState.shops.map((shop) => (
            <ShopCard
              key={shop.id}
              shop={shop}
              isSelected={shopState.selectedShop?.id === shop.id}
              onSelect={shopState.selectShop}
            />
          ))}
        </div>
      ) : !shopState.loading && !shopState.error ? (
        <div className="empty-shops mt-5 min-h-36">
          <span className="empty-orbit" aria-hidden="true"><StoreIcon width={17} height={17} /></span>
          <p className="mt-3 text-sm text-stone-300">No shops found in this area</p>
          <p className="mt-1 text-xs text-stone-500">Try a larger search radius</p>
        </div>
      ) : null}
      <div className="mt-3 flex items-center justify-between text-[10px] text-stone-600">
        <span>Map data © OpenStreetMap contributors</span>
        {shopState.shops.length > 0 && <span>{shopState.shops.length} found</span>}
      </div>
    </section>
  );
}
