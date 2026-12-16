import { ArrowUpRightIcon, StoreIcon } from "../../components/Icons.jsx";

export default function NearbyShops() {
  return (
    <section className="panel-card p-5 sm:p-6" aria-labelledby="shops-title">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="small-icon-tile">
            <StoreIcon width={18} height={18} aria-hidden="true" />
          </span>
          <div>
            <h2 id="shops-title" className="text-sm font-medium text-stone-100">
              Nearby shops
            </h2>
            <p className="mt-1 text-xs text-stone-500">A few good places, just around the corner</p>
          </div>
        </div>
        <ArrowUpRightIcon width={17} height={17} className="text-stone-600" aria-hidden="true" />
      </div>
      <div className="empty-shops mt-5">
        <span className="empty-orbit" aria-hidden="true">
          <StoreIcon width={17} height={17} />
        </span>
        <p className="mt-3 text-sm text-stone-300">Your local finds will appear here</p>
        <p className="mt-1 text-xs text-stone-500">Connect your location to get started</p>
      </div>
    </section>
  );
}
