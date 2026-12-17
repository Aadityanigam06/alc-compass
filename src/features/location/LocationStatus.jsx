import { MapPinIcon, NavigationIcon } from "../../components/Icons.jsx";
import { useAppContext } from "../../context/AppContext.jsx";

export default function LocationStatus() {
  const { location, requestLocation } = useAppContext();
  const hasLocation = location.status === "ready";
  const position = location.position;
  const buttonLabel = location.status === "requesting" ? "Finding you…" : hasLocation ? "Recheck position" : "Use my location";

  return (
    <section className="location-panel" aria-labelledby="location-title">
      <div className="location-readout">
        <div className="location-heading">
          <span className="small-icon-tile">
            <MapPinIcon width={18} height={18} aria-hidden="true" />
          </span>
          <div>
            <h2 id="location-title" className="ui-title text-sm font-medium">
              Field position
            </h2>
            <p className="ui-muted mt-1 text-xs">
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
        <p className="location-accuracy ui-muted" aria-live="polite">
          <span className="readout-label">GPS accuracy</span>
          <span className="readout-value">±{Math.round(position.accuracy)} m</span>
          {position.accuracy > 100 && <span className="ui-warning ml-1">— accuracy is low</span>}
        </p>
      )}
      {location.error && (
        <p className="ui-error mt-3 text-xs leading-5" role="alert">{location.error.message}</p>
      )}
      <div className="location-privacy ui-muted">
        Your coordinates are sent to OpenStreetMap's public search service to find nearby shops and are not stored by Alcohol Compass.
      </div>
    </section>
  );
}
