import AppHeader from "../components/AppHeader.jsx";
import CompassInterface from "../features/compass/CompassInterface.jsx";
import LocationStatus from "../features/location/LocationStatus.jsx";
import NearbyShops from "../features/venues/NearbyShops.jsx";

export default function App() {
  return (
    <div className="app-shell min-h-screen">
      <AppHeader />
      <main className="mx-auto grid w-full max-w-6xl gap-5 px-4 pb-10 pt-6 sm:px-8 sm:pt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(310px,0.7fr)] lg:gap-6 lg:pt-12">
        <CompassInterface />
        <div className="flex flex-col gap-5">
          <LocationStatus />
          <NearbyShops />
          <p className="px-1 text-[11px] leading-5 text-stone-600">
            Please enjoy responsibly. Alcohol is for adults of legal drinking age only.
          </p>
        </div>
      </main>
      <footer className="mx-auto flex max-w-6xl items-center justify-between border-t border-white/[0.06] px-5 py-5 text-[10px] uppercase tracking-[0.16em] text-stone-600 sm:px-8">
        <span>Alcohol Compass</span>
        <span>Good things, close by.</span>
      </footer>
    </div>
  );
}
