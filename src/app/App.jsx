import AppHeader from "../components/AppHeader.jsx";
import CompassInterface from "../features/compass/CompassInterface.jsx";
import LocationStatus from "../features/location/LocationStatus.jsx";
import NearbyShops from "../features/venues/NearbyShops.jsx";

export default function App() {
  return (
    <div className="app-shell min-h-screen">
      <AppHeader />
      <main className="editorial-layout">
        <CompassInterface />
        <div className="editorial-side">
          <LocationStatus />
          <NearbyShops />
          <p className="app-disclaimer px-1 text-[11px] leading-5">
            Please enjoy responsibly. Alcohol is for adults of legal drinking age only.
          </p>
        </div>
      </main>
      <footer className="app-footer mx-auto flex max-w-6xl items-center justify-between px-5 py-5 text-[10px] uppercase tracking-[0.16em] sm:px-8">
        <span>Alcohol Compass</span>
        <span>Good things, close by.</span>
      </footer>
    </div>
  );
}
