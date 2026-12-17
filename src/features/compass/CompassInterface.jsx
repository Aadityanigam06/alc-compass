import { useEffect, useRef } from "react";
import { useAppContext } from "../../context/AppContext.jsx";
import {
  calculateRelativeBearing,
  calculateShortestBearingDelta
} from "../../services/bearing.js";

const directions = [
  { label: "N", className: "direction-north" },
  { label: "E", className: "direction-east" },
  { label: "S", className: "direction-south" },
  { label: "W", className: "direction-west" }
];

export default function CompassInterface() {
  const { shopState, orientation } = useAppContext();
  const needleRef = useRef(null);
  const currentAngleRef = useRef(0);
  const initializedRef = useRef(false);
  const selectedShop = shopState.selectedShop;
  const targetBearing = selectedShop?.bearing ?? null;
  const relativeBearing = targetBearing === null
    ? null
    : orientation.heading === null
      ? targetBearing
      : calculateRelativeBearing(targetBearing, orientation.heading);

  useEffect(() => {
    const needle = needleRef.current;
    if (!needle || relativeBearing === null) return;

    const delta = calculateShortestBearingDelta(currentAngleRef.current, relativeBearing);
    const nextAngle = currentAngleRef.current + delta;
    currentAngleRef.current = nextAngle;

    if (!initializedRef.current) {
      needle.style.transition = "none";
      needle.style.transform = `translate(-50%, -50%) rotate(${nextAngle}deg)`;
      initializedRef.current = true;
      return;
    }

    needle.style.transition = "";
    needle.style.transform = `translate(-50%, -50%) rotate(${nextAngle}deg)`;
  }, [relativeBearing]);

  const live = orientation.status === "live";
  const canEnable = orientation.canEnable && !live;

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
        <span className={`live-indicator ${live ? "is-live" : ""}`} aria-label={live ? "Live compass" : "Compass preview mode"}>
          <span />
          {live ? "LIVE" : "PREVIEW"}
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
              <div ref={needleRef} className="needle" aria-hidden="true">
                <span className="needle-north" />
                <span className="needle-south" />
              </div>
              <span className="needle-pivot" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <div className="heading-readout">
        <span className="readout-number">{relativeBearing === null ? "—" : `${Math.round(relativeBearing)}°`}</span>
        <span className="readout-unit">{live ? "RELATIVE" : "PREVIEW"}</span>
      </div>
      <div className="compass-footer">
        <span className={`footer-dot ${live ? "is-live" : ""}`} />
        <span>{live ? "Live compass" : "Preview mode"}</span>
        {canEnable && (
          <>
            <span className="footer-separator">·</span>
            <button
              className="compass-status-button"
              type="button"
              disabled={orientation.status === "requesting"}
              onClick={orientation.enableOrientation}
            >
              {orientation.status === "requesting" ? "Enabling…" : "Enable Compass"}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
