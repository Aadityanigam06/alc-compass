import { MapPinIcon, NavigationIcon } from "../../components/Icons.jsx";
import { useAppContext } from "../../context/AppContext.jsx";

export default function LocationStatus() {
  const { location, requestLocation } = useAppContext();
  const hasLocation = location.status === "ready";
  const position = location.position;
  const buttonLabel = location.status === "requesting" ? "Finding you…" : hasLocation ? "Refresh location" : "Use my location";

  return (
    <section className="panel-card p-5 sm:p-6" aria-labelledby="location-title">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="small-icon-tile">
            <MapPinIcon width={18} height={18} aria-hidden="true" />
          </span>
          <div>
            <h2 id="location-title" className="text-sm font-medium text-stone-100">
              Your location
            </h2>
            <p className="mt-1 text-xs text-stone-500">
              {hasLocation ? "Location available" : location.status === "requesting" ? "Finding your location…" : "Location not connected"}
            </p>
          </div>
        </div>
        <button
          className="location-button"
          type="button"
          onClick={requestLocation}
          disabled={location.status === "requesting"}
          aria-label={buttonLabel}
        >
          <NavigationIcon width={14} height={14} aria-hidden="true" />
          <span>{buttonLabel}</span>
        </button>
      </div>
      {position && (
        <p className="mt-3 text-xs text-stone-400" aria-live="polite">
          GPS accuracy: ±{Math.round(position.accuracy)} m
          {position.accuracy > 100 && <span className="ml-1 text-amber-300">— accuracy is low</span>}
        </p>
      )}
      {location.error && (
        <p className="mt-3 text-xs leading-5 text-rose-300" role="alert">{location.error.message}</p>
      )}
      <div className="mt-5 border-t border-white/[0.07] pt-4 text-xs leading-5 text-stone-500">
        Your coordinates are sent to OpenStreetMap's public search service to find nearby shops and are not stored by Alcohol Compass.
      </div>
    </section>
  );
}
