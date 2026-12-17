import { getGoogleMapsDirectionsUrl } from "../../utils/googleMaps.js";

const statusLabels = { OPEN: "Open", CLOSED: "Closed", UNKNOWN: "Hours unavailable" };

function formatDistance(distance) {
  if (distance < 1000) return `${Math.round(distance)} m`;
  return `${(distance / 1000).toFixed(1)} km`;
}

export default function ShopCard({ shop, index, isSelected = false, onSelect }) {
  const selectShop = () => onSelect(shop.id);

  return (
    <article
      className="shop-row cursor-pointer"
      role="button"
      tabIndex={0}
      aria-current={isSelected ? "true" : undefined}
      aria-label={`Select ${shop.name} as compass destination`}
      onClick={selectShop}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectShop();
        }
      }}
    >
      <span className="shop-index" aria-hidden="true">{String(index).padStart(2, "0")}</span>
      <div className="shop-row-content">
        <div className={`shop-name-mark ${isSelected ? "is-selected" : ""}`}>
          <h3 className="shop-card-title text-sm font-medium">{shop.name}</h3>
          {isSelected && (
            <svg className="shop-selection-mark" viewBox="0 0 100 54" aria-hidden="true">
              <path d="M8 30C18 10 76 5 91 21C105 36 69 49 28 47C10 46 2 39 8 30Z" />
              <path d="M12 33C28 15 75 10 88 24C97 34 70 45 31 43" />
            </svg>
          )}
        </div>
        <div className="shop-row-meta">
          <span>{formatDistance(shop.distance)} away</span>
          <span aria-hidden="true">·</span>
          <span className={shop.status === "OPEN" ? "shop-status-open" : "shop-status-other"}>
            {statusLabels[shop.status]}
          </span>
          {isSelected && <span className="destination-label">Destination</span>}
        </div>
        {shop.address && <p className="shop-card-address mt-1 text-xs leading-5">{shop.address}</p>}
      </div>
      <a
        className="shop-card-link inline-flex items-center gap-1 text-xs font-medium"
        href={getGoogleMapsDirectionsUrl(shop)}
        target="_blank"
        rel="noreferrer"
        onClick={(event) => event.stopPropagation()}
      >
        Open route <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
