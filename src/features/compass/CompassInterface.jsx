import { useAppContext } from "../../context/AppContext.jsx";

const directions = [
  { label: "N", className: "direction-north" },
  { label: "E", className: "direction-east" },
  { label: "S", className: "direction-south" },
  { label: "W", className: "direction-west" }
];

export default function CompassInterface() {
  const { appState } = useAppContext();

  return (
    <section className="compass-card panel-card" aria-labelledby="compass-title">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Your neighborhood guide</p>
          <h1 id="compass-title" className="mt-2 text-2xl font-medium tracking-tight text-stone-100 sm:text-[28px]">
            Find your <span className="text-mint">true north.</span>
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-6 text-stone-400">
            A little direction for your next local discovery.
          </p>
        </div>
        <span className="live-indicator" aria-label="Compass preview mode">
          <span />
          PREVIEW
        </span>
      </div>

      <div className="compass-stage" role="img" aria-label="Decorative compass preview with north, east, south, and west indicators">
        <div className="compass-halo" />
        <div className="compass-shell">
          <div className="compass-ticks">
            <div className="compass-face">
              {directions.map(({ label, className }) => (
                <span key={label} className={`direction-label ${className}`}>
                  {label}
                </span>
              ))}
              <span className="direction-label direction-ne">NE</span>
              <span className="direction-label direction-se">SE</span>
              <span className="direction-label direction-sw">SW</span>
              <span className="direction-label direction-nw">NW</span>
              <div className="needle" aria-hidden="true">
                <span className="needle-north" />
                <span className="needle-south" />
              </div>
              <span className="needle-pivot" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <div className="heading-readout">
        <span className="readout-number">{appState.heading ?? "— —"}</span>
        <span className="readout-unit">{appState.heading === null ? "AWAITING SENSOR" : "DEGREES"}</span>
      </div>
      <div className="compass-footer">
        <span className="footer-dot" />
        <span>Compass sensor not connected</span>
        <span className="footer-separator">·</span>
        <span>Preview mode</span>
      </div>
    </section>
  );
}
