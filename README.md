# Africa Weather

A responsive, installable weather web app covering all 54 African countries. Pick a country and see live weather for its cities, search for any other town or village, and watch the background and animation change to match the real conditions.

**Live demo:** [https://africancountriesweather.vercel.app/](https://africancountriesweather.vercel.app/)

## Features

- All 54 African countries, grouped by region: Southern Africa (SADC), North Africa, West Africa, East Africa and Central Africa
- More than 800 built-in cities and towns, including smaller places such as Chimanimani (Zimbabwe)
- Weather cards for every listed city in the selected country, loaded with a single API request
- Search box for any town, city or village in Africa, whichever country is selected (uses the Open-Meteo geocoding API), so places not in the built-in list still work
- Click any city card to open its full weather view
- Current temperature, rain, wind speed and humidity
- Hourly forecast for today and a 7-day forecast
- Animated weather backgrounds: sunny, cloudy, rain, drizzle, fog, snow and thunderstorm
- "Near Me" button that uses your device location
- Farming tip based on current conditions (for example, whether to water crops)
- Light and dark mode
- Progressive Web App: installable on phone or desktop, with an offline demo mode
- Mobile friendly layout with hamburger navigation

## Tech Stack

- HTML5
- CSS3 (Flexbox, Grid, animations, media queries)
- Vanilla JavaScript (no frameworks)
- [Open-Meteo API](https://open-meteo.com/) for live weather data and place search (no API key required)
- Service Worker and Web App Manifest for PWA support

## Project Structure

```
Africa-Weather/
├── index.html
├── style.css
├── script.js
├── sw.js
├── manifest.json
└── imgs/
    ├── logo.png
    ├── background.jpg
    ├── sunny.jpg
    ├── cloudy.jpg
    ├── rain.jpg
    ├── drizzle.jpg
    ├── fog.jpg
    ├── snow.jpg
    └── thunder.jpg
```

## Getting Started

1. Clone the repository

   ```bash
   git clone https://github.com/your-username/Africa-Weather.git
   cd Africa-Weather
   ```

2. Serve the folder with any local server (the service worker needs `http://localhost` or HTTPS, it will not run from `file://`)

   ```bash
   npx serve
   ```

   Or place the folder in your XAMPP `htdocs` directory and open `http://localhost/Africa-Weather/`.

3. Open the app in your browser and choose a country.

## How It Works

- `script.js` holds a `DATA` object mapping each country code to its cities and coordinates.
- Selecting a country fills the city dropdown and requests current weather for all of that country's cities in one Open-Meteo call.
- Selecting a city requests current conditions, hourly data and a 7-day forecast, then updates the background, animation and farming tip.
- The search box queries the Open-Meteo geocoding API, keeps only African places, lists matches from the selected country first, and shows the weather for the place you pick.
- If the network is unavailable, the app falls back to an offline demo view and the service worker serves cached files.

## Adding More Cities

Open `script.js` and add an entry to the country's array in `DATA`:

```js
ZW: [
  ["Harare", -17.82, 31.05],
  ["Your City", latitude, longitude],
],
```

## Image Credits

All images in the `imgs/` folder (logo, page background and the weather backgrounds for sunny, cloudy, rain, drizzle, fog, snow and thunderstorm) were generated with Meta AI.

## Data Source

Weather data is provided by [Open-Meteo](https://open-meteo.com/), which is free for non-commercial use.

## Deployment

The project is static, so it can be hosted on GitHub Pages, Vercel or Netlify with no build step. The live version is deployed on Vercel at [africancountriesweather.vercel.app](https://africancountriesweather.vercel.app/). Host it at the root of a domain so the manifest and service worker paths (`/index.html`, `/imgs/...`) resolve correctly.

## Author

Destin

## License

This project is open source and available under the MIT License.
