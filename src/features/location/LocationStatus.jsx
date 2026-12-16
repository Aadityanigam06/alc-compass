import { MapPinIcon, NavigationIcon } from "../../components/Icons.jsx";
import { useAppContext } from "../../context/AppContext.jsx";

export default function LocationStatus() {
  const { appState } = useAppContext();
  const hasLocation = appState.locationStatus === "ready";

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
              {hasLocation ? "Location available" : "Not connected"}
            </p>
          </div>
        </div>
        <button
          className="location-button"
          type="button"
          disabled
          aria-label="Enable location (coming soon)"
        >
          <NavigationIcon width={14} height={14} aria-hidden="true" />
          <span>Coming soon</span>
        </button>
      </div>
      <div className="mt-5 border-t border-white/[0.07] pt-4 text-xs leading-5 text-stone-500">
        Your location will help point you toward nearby shops. Nothing is shared or stored.
      </div>
    </section>
  );
}
