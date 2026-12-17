import { getGoogleMapsDirectionsUrl } from "../../utils/googleMaps.js";

const statusLabels = { OPEN: "Open", CLOSED: "Closed", UNKNOWN: "Hours unavailable" };

function formatDistance(distance) {
  if (distance < 1000) return `${Math.round(distance)} m`;
  return `${(distance / 1000).toFixed(1)} km`;
}

export default function ShopCard({ shop, isSelected = false, onSelect }) {
  const selectShop = () => onSelect(shop.id);

  return (
    <article
      className={`cursor-pointer rounded-xl border p-3.5 transition-colors ${
        isSelected
          ? "border-emerald-300/50 bg-emerald-300/[0.08]"
          : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.14]"
      }`}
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
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-stone-100">{shop.name}</h3>
          <p className="mt-1 text-xs text-stone-500">{formatDistance(shop.distance)} away</p>
        </div>
        <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] ${shop.status === "OPEN" ? "bg-emerald-300/10 text-emerald-200" : "bg-white/[0.06] text-stone-400"}`}>
          {statusLabels[shop.status]}
        </span>
      </div>
      {shop.address && <p className="mt-2 text-xs leading-5 text-stone-400">{shop.address}</p>}
      <a
        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-emerald-200 hover:text-emerald-100"
        href={getGoogleMapsDirectionsUrl(shop)}
        target="_blank"
        rel="noreferrer"
        onClick={(event) => event.stopPropagation()}
      >
        Directions <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
