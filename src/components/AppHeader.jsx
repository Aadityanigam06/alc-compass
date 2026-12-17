import { CompassIcon } from "./Icons.jsx";

export default function AppHeader() {
  return (
    <header className="app-header flex items-center justify-between px-5 py-4 sm:px-8">
      <a className="flex items-center gap-3" href="./" aria-label="Alcohol Compass home">
        <span className="brand-mark">
          <CompassIcon width={20} height={20} aria-hidden="true" />
        </span>
        <span className="app-header-wordmark text-sm font-semibold tracking-[0.04em]">
          ALCOHOL <span className="app-header-wordmark-muted font-normal">COMPASS</span>
        </span>
      </a>
    </header>
  );
}
