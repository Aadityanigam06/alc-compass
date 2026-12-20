# Alcohol Compass

**A location-based compass that points you towards the nearest alc shop.**

Alc Compass is a Progressive Web App (PWA) that replaces the traditional north-pointing compass with a compass that guides you towards nearby alc and wine shops.

It uses your device's location to discover nearby shops and its orientation sensors to calculate the direction you need to travel. You can also explore nearby shops, select a destination manually, and get directions through Google Maps.

## Features

- **Live Compass:** Points towards your selected shop using your device's orientation sensors.
- **Nearby Shop Discovery:** Finds alcohol and wine shops using OpenStreetMap data.
- **Distance Calculation:** Calculates the distance between your current location and nearby shops.
- **Automatic Destination Selection:** Automatically selects the nearest available shop.
- **Manual Shop Selection:** Select any shop from the nearby list to change the compass destination.
- **Opening Hours:** Displays open or closed status when opening-hours information is available in OpenStreetMap.
- **Adjustable Search Radius:** Explore shops within different search distances.
- **Google Maps Integration:** Open directions to a selected shop.
- **Progressive Web App:** Installable on supported mobile and desktop devices.
- **Responsive Design:** Designed to work across mobile and desktop screens.

## Tech Stack

| Technology             | Purpose                                   |
| ---------------------- | ----------------------------------------- |
| React                  | User interface and component architecture |
| Vite                   | Development server and build tooling      |
| Tailwind CSS           | Styling and responsive layouts            |
| JavaScript             | Application logic and calculations        |
| OpenStreetMap          | Geographic shop data                      |
| Overpass API           | Querying nearby shops                     |
| Geolocation API        | Accessing device location                 |
| Device Orientation API | Reading device heading                    |
| vite-plugin-pwa        | PWA functionality and service worker      |
| GitHub Pages           | Static hosting and deployment             |

## How It Works

### 1. Location Detection

The application uses the browser's Geolocation API to obtain the user's current coordinates, subject to location permission.

### 2. Shop Discovery

Nearby shops are retrieved from OpenStreetMap through the Overpass API.

The application searches for locations tagged with:

- `shop=alcohol`
- `shop=wine`

### 3. Distance and Direction

The application calculates the distance and geographic bearing between the user's location and each discovered shop.

It uses the Haversine formula for distance calculations and bearing calculations to determine the direction of each destination.

### 4. Compass Orientation

The Device Orientation API provides the device's heading where supported.

The application compares the device heading with the selected shop's bearing to calculate the compass needle's relative rotation.

The compass needle therefore points towards the selected destination rather than geographic north.

### 5. Opening Hours

Opening-hours information is retrieved from OpenStreetMap tags when available.

The application evaluates the available schedule to determine whether a shop is currently open. If opening-hours information is missing, its status is displayed as unavailable rather than being guessed.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/aadityanigam06/alc-compass.git
```

Navigate into the project directory:

```bash
cd alcohol-compass
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

### Run Tests

```bash
npm test
```

## Deployment

Alc Compass is deployed using **GitHub Pages**.

The production build is generated using Vite and deployed through GitHub Actions.

To deploy your own version:

1. Fork or clone the repository.
2. Configure the correct `base` path in `vite.config.js` for your GitHub repository.
3. Push your changes to the configured deployment branch.
4. Enable GitHub Pages with GitHub Actions as the build and deployment source.
5. Wait for the deployment workflow to complete.
6. Open the published URL on your device.

## Mobile Installation

Alc Compass is a Progressive Web App and can be added to your device's Home Screen.

**iPhone:**

1. Open the deployed website in Safari.
2. Tap the Share button.
3. Select **Add to Home Screen**.

**Android:**

1. Open the website in a supported browser such as Chrome.
2. Open the browser menu.
3. Select **Install app** or **Add to Home Screen**, depending on the browser.

For compass functionality, allow location access and enable device orientation permissions when prompted. Sensor availability and permission requirements vary across browsers and devices.

## Data and Limitations

- Shop information depends on OpenStreetMap contributions and may be incomplete or outdated.
- Not every shop has opening-hours information.
- The Overpass API is a public community service and may occasionally be slow or unavailable.
- Location and device orientation accuracy depend on the device and browser.
- Compass functionality requires a supported device orientation sensor.
- The application does not guarantee that a listed shop is currently operating or selling a particular product.

## Data Sources

- [OpenStreetMap](https://www.openstreetmap.org/) — Geographic and shop data.
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API) — Querying OpenStreetMap data.

OpenStreetMap data is available under the [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/).

## License

This project is open-source. Add a `LICENSE` file to the repository if you intend to distribute it under a specific license.
