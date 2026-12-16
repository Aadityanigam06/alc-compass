import { CompassIcon, MenuIcon } from "./Icons.jsx";

export default function AppHeader() {
  return (
    <header className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4 sm:px-8">
      <a className="flex items-center gap-3" href="./" aria-label="Alcohol Compass home">
        <span className="brand-mark">
          <CompassIcon width={20} height={20} aria-hidden="true" />
        </span>
        <span className="text-sm font-semibold tracking-[0.04em] text-stone-100">
          ALCOHOL <span className="font-normal text-stone-400">COMPASS</span>
        </span>
      </a>
      <div className="flex items-center gap-3">
        <span className="hidden rounded-full border border-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-stone-400 sm:inline-flex">
          Preview
        </span>
        <button
          className="icon-button"
          type="button"
          aria-label="Menu (coming soon)"
          disabled
        >
          <MenuIcon width={19} height={19} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
