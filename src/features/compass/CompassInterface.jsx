import { useEffect, useRef } from "react";
import { useAppContext } from "../../context/AppContext.jsx";
import {
  calculateRelativeBearing,
  calculateShortestBearingDelta
} from "../../services/bearing.js";

const directions = [
  { label: "N", className: "direction-north" },
  { label: "NE", className: "direction-ne" },
  { label: "E", className: "direction-east" },
  { label: "SE", className: "direction-se" },
  { label: "S", className: "direction-south" },
  { label: "SW", className: "direction-sw" },
  { label: "W", className: "direction-west" },
  { label: "NW", className: "direction-nw" }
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
    <section className="compass-card" aria-labelledby="compass-title">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Explorer's field guide</p>
          <h1 id="compass-title" className="compass-title mt-2 text-2xl font-medium tracking-tight sm:text-[28px]">
            Let the <span className="text-mint">bottle lead.</span>
          </h1>
          <p className="compass-description mt-2 max-w-sm text-sm leading-6">
            A little help for your next local discovery.
          </p>
        </div>
        <span className={`live-indicator ${live ? "is-live" : ""}`} aria-label={live ? "Live bearing" : "Estimated direction preview"}>
          <span />
          {live ? "LIVE BEARING" : "ESTIMATED"}
        </span>
      </div>

      <div className="compass-stage" role="img" aria-label="Decorative compass preview with north, east, south, and west indicators">
        <div className="compass-halo" />
        <div className="compass-shell">
          <div className="compass-ticks">
            <div className="compass-face">
              <div ref={needleRef} className="needle" aria-hidden="true">
                <svg className="bottle-needle" viewBox="0 0 64 180" focusable="false">
                  <path
                    className="bottle-needle-body"
                    d="M25 5h14v17c0 5 3 8 7 12l8 9c3 3 5 8 5 13v102c0 8-6 14-14 14H19c-8 0-14-6-14-14V56c0-5 2-10 5-13l8-9c4-4 7-7 7-12V5Z"
                  />
                  <path className="bottle-needle-neck" d="M23 5h18v10H23z" />
                  <path className="bottle-needle-label" d="M10 92h44v40H10z" />
                  <path className="bottle-needle-detail" d="M18 102h28v4H18zm0 12h28v4H18z" />
                  <circle className="bottle-needle-cap" cx="32" cy="5" r="7" />
                </svg>
              </div>
              <span className="needle-pivot" aria-hidden="true" />
            </div>
            {directions.map(({ label, className }) => (
              <span key={label} className={`direction-label ${className}`}>
                {label}
              </span>
            ))}
            <span className="cardinal-marker cardinal-marker-n" aria-hidden="true" />
            <span className="cardinal-marker cardinal-marker-e" aria-hidden="true" />
            <span className="cardinal-marker cardinal-marker-s" aria-hidden="true" />
            <span className="cardinal-marker cardinal-marker-w" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="heading-readout">
        <span className="readout-number">{relativeBearing === null ? "—" : `${Math.round(relativeBearing)}°`}</span>
        <span className="readout-unit">{live ? "RELATIVE" : "ESTIMATED"}</span>
      </div>
      <div className="compass-footer">
        <span className={`footer-dot ${live ? "is-live" : ""}`} />
        <span>{live ? "Live bearing" : "Direction preview"}</span>
        {canEnable && (
          <>
            <span className="footer-separator">·</span>
            <button
              className="compass-status-button"
              type="button"
              disabled={orientation.status === "requesting"}
              onClick={orientation.enableOrientation}
            >
              {orientation.status === "requesting" ? "Enabling…" : "ENABLE COMPASS"}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
