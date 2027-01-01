<div align="center">

# SkyPulse

**A live, responsive weather dashboard inspired by Google Weather / Pixel M3 Expressive UI, featuring full-viewport climate animations, liquid-glass cards, animated weather icons, realistic moon & eclipse tracking, and zero-key Open-Meteo APIs.**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Material UI](https://img.shields.io/badge/Material_UI-M3-007FFF?logo=mui&logoColor=white)
![Open-Meteo](https://img.shields.io/badge/API-Open--Meteo-2563EB?logo=cloud&logoColor=white)
![Zero .env](https://img.shields.io/badge/Config-Zero_.env-10B981)
![Responsive](https://img.shields.io/badge/Layout-Mobile%20|%20Tablet%20|%20PC-F59E0B)

</div>

---

## Overview

> **SkyPulse** delivers real-time forecasts, hourly trends, multi-day history, air quality, and smart astronomy/safety insights with **zero API keys or paid subscriptions**. Built with **React + Material UI (MUI)** and powered by **Open-Meteo**, it features a floating oval navbar with custom per-letter opacity-faded branding, a full-viewport living weather background, a **Transparent Liquid-Glass / Adaptive Colored** card toggle, realistic animated icons, and modular climate effects that react directly to live conditions.

---

## Architecture

- **Front-End** — React + Vite + Material UI (MUI) with modular weather themes in `src/theme/`
- **Weather & Air Data** — Open-Meteo free keyless Geocoding, Weather Forecast, and Air Quality APIs (zero `.env` required)
- **Visual Effects** — Full-viewport animated climate background, custom SVG animated weather icons, and dynamic snow/flood footer ground layers

```text
SkyPulse/
├── src/
│   ├── components/
│   │   ├── TopBar.jsx              # Floating oval navbar, SkyPulse brand, search & city marquee
│   │   ├── LogoLoop.jsx            # Smooth infinite scrolling quick-city selector
│   │   ├── AnimatedWeatherIcon.jsx # Pure SVG + CSS animated weather icons
│   │   ├── Footer.jsx              # Theme-aware footer with snow/flood ground effects & links
│   │   └── ...                     # Hero card, hourly/daily forecasts, metrics, insights, moon card
│   ├── public/
│   │   └── assets/
│   │       ├── SkyPulse-logo.png   # Custom SP cloud & sun brand logo
│   │       └── favicon             # Pixel-tuned site favicon
│   ├── theme/
│   │   ├── sunny.js                # Clear / Sunny day palette
│   │   ├── rain.js                 # Rain / Drizzle palette
│   │   ├── storm.js                # Thunderstorm palette
│   │   ├── snow.js                 # Snow palette
│   │   ├── cloud.js                # Cloudy / Overcast palette
│   │   ├── mist.js                 # Mist / Fog palette
│   │   └── night.js                # Clear Night / Cosmic palette
│   ├── App.jsx                     # Main weather dashboard & state management
│   └── main.jsx                    # Application entry point
├── index.html                      # Document title & favicon configuration
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

---

## Key Features

### Floating Oval Navbar & Branding

- **Custom Capsule Design:** Single floating pill/oval header adapting smoothly across desktop (`999px` capsule) and mobile (`28px` rounded wrap).
- **Per-Letter Opacity Wordmark:** Bold **SkyPulse** typography with `SkyPulse-logo.png` using a blue (`Sky`) to warm amber-gold (`Pulse`) cascading opacity fade.
- **Compact Search & Geolocation:** Search any city worldwide or tap the **My Location** button for instant browser geolocation lookup.
- **Infinite City Marquee:** Interactive scrolling chip bar (`Trichy`, `Chennai`, `Coimbatore`, `Bangalore`, `London`, `New York`, `Tokyo`, `Singapore`, and more) with pause-on-hover and drag support.

### Full-Viewport Climate Scenes & Card Modes

- **Living Full-Screen Background:** Dynamic weather animations run across the entire viewport with high particle density and depth layering—multi-layered starfields and random shooting stars/comets at night, sunlit morning skies, angled rain/drizzle streaks, rolling storm clouds with lightning flashes, drifting mist, and swaying snow.
- **Transparent / Colored Card Toggle:** Switch seamlessly between translucent **Liquid-Glass** cards (letting background animations show softly behind sharp typography) and **Weather-Adaptive Colored** cards tinted to match the live climate and temperature (saved in `localStorage`).
- **Dynamic Footer Ground Accumulation:** Realistic animated **snowbank/snowdrift accumulation** during snow and **rising rippling floodwater waves** during rain and thunderstorms anchored cleanly along the footer edge.
- **Animated Weather Icons:** Custom SVG + CSS animated weather icons across the Hero card, Hourly Forecast, and Daily Forecast.

### Forecasts, Expanded Metrics & Smart Insights

- **Dynamic Hourly & Daily Forecasts:** Smooth, horizontally scrollable **Hourly Forecast** and **Daily Forecast** sections showing past days, today, tomorrow, and upcoming days with animated icons, precipitation chances, and highs/lows.
- **Comprehensive Current Conditions:** Clean 2-column metric grid covering **Wind** (displayed in both `km/h` and `mph`), **Humidity**, **UV Index**, **Pressure**, **Precipitation**, **AQI (Air Quality Index)** with indicator bar, **Pollen** (`Tree`, `Grass`, `Ragweed`), **Dew Point**, and **Visibility**—anchored by a full-width horizontal **Cloudiness bar**.
- **Sunrise, Sunset & Realistic Moon Phase Card:** Arc-based Sunrise/Sunset tracker stacked above a textured cratered **Moon Phase card** featuring soft shadow shading, **New Moon**, **First/Last Quarter**, **Full Moon**, **Moonrise/Moonset** times, and automatic **2026–2028 Solar & Lunar Eclipse** visual overrides and badges.
- **Condition-Aware Insights Panel:** Practical guidance matched to live conditions—outdoor activity suitability (walking, cycling, jogging), umbrella alerts, severe storm/snow/air-quality stay-indoors warnings, and stargazing tips on clear nights or celestial events.
- **3D Tactile Toggle & Smart Controls:** Pill-shaped `°C / °F` infinity toggle with gradient sliding knob, spinning 360° refresh button with loading lockout, local storage caching, validation, and auto-refresh polling.

---

## APIs Used

**100% Free & Keyless** — No `.env` file or API key setup required.

| Service                             | Purpose                                                                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Open-Meteo Geocoding API**        | Converts city search queries into latitude & longitude coordinates                                                        |
| **Open-Meteo Weather Forecast API** | Fetches live temperature, feels-like, weather codes, `is_day`, past/upcoming daily & hourly forecasts, and astronomy data |
| **Open-Meteo Air Quality API**      | Fetches real-time AQI and air quality metrics with zero API key                                                           |

---

## Live Demo

- View by clicking this " [SkyPulse](https://skypulse-live.vercel.app) "

### Preview

<video src="https://github.com/Dark-Vinaal/SkyPulse/raw/main/src/public/assets/SkyPulse.mp4" controls width="100%"></video>

---

## Deployment

- **Source Code:** Push clean source files to GitHub with `.gitignore` excluding `node_modules/`, `dist/`, `.env*`, editor configs, and logs.
- **Hosting:** Deploy directly to **Netlify**, **Vercel**, or **GitHub Pages** as a static Vite SPA — zero environment variables required.

---

## 📄 License

This project is released under the **Apache License 2.0**,

- ✔ You can use it
- ✔ You can modify it
- ✔ You can share it
- ✔ You can contribute
- ✔ Patent use is protected
- ℹ State any changes you make

---

## 👨‍💻 Author

**Vinaal R**

<p align="left">
  <a href="https://vinaalr.netlify.app/">
    <img src="https://img.shields.io/badge/View_Portfolio-111827?style=for-the-badge&logo=netlify&logoColor=00C7B7" alt="View Portfolio"/>
  </a>
  <a href="https://darkxzz.netlify.app/">
    <img src="https://img.shields.io/badge/Explore_Linktree-111827?style=for-the-badge&logo=linktree&logoColor=43E55E" alt="Explore Linktree"/>
  </a>
  <a href="https://www.linkedin.com/in/vinaal/">
    <img src="https://img.shields.io/badge/Connect_on_LinkedIn-111827?style=for-the-badge&logo=linkedin&logoColor=0A66C2" alt="Connect on LinkedIn"/>
  </a>
  <a href="https://github.com/Dark-Vinaal">
    <img src="https://img.shields.io/badge/Open_GitHub_Profile-111827?style=for-the-badge&logo=github&logoColor=A855F7" alt="Follow Me On GitHub Profile"/>
  </a>
</p>

---

> ⭐ _If you found this project useful, consider giving it a star and sharing it with fellow developers!_

---
