import { StoreIcon } from "../../components/Icons.jsx";
import { useAppContext } from "../../context/AppContext.jsx";
import SearchRadiusSelector from "./SearchRadiusSelector.jsx";
import ShopCard from "./ShopCard.jsx";

export default function NearbyShops() {
  const { location, radius, setRadius, shopState } = useAppContext();
  const hasLocation = location.status === "ready" && Boolean(location.position);

  return (
    <section className="nearby-panel" aria-labelledby="shops-title">
      <div className="flex items-center justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="small-icon-tile">
            <StoreIcon width={18} height={18} aria-hidden="true" />
          </span>
          <div>
            <h2 id="shops-title" className="ui-title text-sm font-medium">
              Nearby discoveries
            </h2>
            <p className="ui-muted mt-1 text-xs">Alcohol and wine shops nearby</p>
          </div>
        </div>
        <SearchRadiusSelector value={radius} onChange={setRadius} />
      </div>
      {shopState.outdated && (
        <p className="ui-warning-banner mt-4 px-3 py-2 text-xs">
          These results may be outdated based on your movement.
        </p>
      )}
      {shopState.error && (
        <p className="ui-error-banner mt-4 px-3 py-2 text-xs leading-5" role="alert">
          {shopState.error} Existing results are kept when available.
        </p>
      )}
      {shopState.loading && (
        <p className="ui-loading mt-4 text-xs" role="status">Searching OpenStreetMap…</p>
      )}
      {hasLocation && shopState.shops.length > 0 && (
        <div className="ui-selection mt-4 flex items-center justify-between gap-3 px-3 py-2 text-xs">
          <span>
            {shopState.selectionMode === "manual" ? "Chosen destination" : "Nearest stop"}
          </span>
          {shopState.selectionMode === "manual" && (
            <button
              className="ui-selection-action"
              type="button"
              onClick={shopState.useAutomaticSelection}
            >
              Find nearest
            </button>
          )}
        </div>
      )}
      {!hasLocation ? (
        <div className="empty-shops mt-5">
          <span className="empty-orbit" aria-hidden="true"><StoreIcon width={17} height={17} /></span>
          <p className="ui-empty-title mt-3 text-sm">Connect your location to discover shops</p>
          <p className="ui-empty-subtitle mt-1 text-xs">Allow location access to search OpenStreetMap</p>
        </div>
      ) : shopState.shops.length > 0 ? (
        <div className="shop-list mt-4 grid w-full min-w-0 grid-cols-[minmax(0,1fr)] gap-0 overflow-y-auto pr-1 lg:max-h-[440px] lg:min-h-0">
          {shopState.shops.map((shop, index) => (
            <ShopCard
              key={shop.id}
              shop={shop}
              index={index + 1}
              isSelected={shopState.selectedShop?.id === shop.id}
              onSelect={shopState.selectShop}
            />
          ))}
        </div>
      ) : !shopState.loading && !shopState.error ? (
        <div className="empty-shops mt-5 min-h-36">
          <span className="empty-orbit" aria-hidden="true"><StoreIcon width={17} height={17} /></span>
          <p className="ui-empty-title mt-3 text-sm">No shops found in this area</p>
          <p className="ui-empty-subtitle mt-1 text-xs">Try a larger search radius</p>
        </div>
      ) : null}
      <div className="ui-map-data mt-3 flex items-center justify-between text-[10px]">
        <span>Map data © OpenStreetMap contributors</span>
        {shopState.shops.length > 0 && <span>{shopState.shops.length} found</span>}
      </div>
    </section>
  );
}
