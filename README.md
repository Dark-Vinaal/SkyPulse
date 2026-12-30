<div align="center">

# SkyPulse

**A live, responsive weather dashboard inspired by Google Weather / Pixel M3 Expressive UI, featuring dynamic climate background animations, automatic day/night theming, and zero-key Open-Meteo APIs.**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Material UI](https://img.shields.io/badge/Material_UI-M3-007FFF?logo=mui&logoColor=white)
![Open-Meteo](https://img.shields.io/badge/API-Open--Meteo-2563EB?logo=cloud&logoColor=white)
![Zero .env](https://img.shields.io/badge/Config-Zero_.env-10B981)
![Responsive](https://img.shields.io/badge/Layout-Mobile%20|%20Tablet%20|%20PC-F59E0B)

</div>

---

## Overview

> **SkyPulse** delivers real-time forecasts, hourly trends, and environmental metrics with **zero API keys or paid subscriptions**. Built with **React + Material UI (MUI)** and powered by **Open-Meteo**, it features a floating oval navbar with custom per-letter opacity-faded branding, a tactile 3D infinity `°C / °F` toggle, and modular looping weather effects that react directly to live conditions.

---

## Architecture

- **Front-End** — React + Vite + Material UI (MUI) with custom Day (`day.js`) and Night (`night.js`) themes
- **Weather Data** — Open-Meteo free keyless Geocoding & Weather Forecast APIs (zero `.env` required)
- **Visual Effects** — Modular CSS + React looping climate backgrounds inside the Hero card (`Sunny`, `Raining`, `Cloudy`, `Misty`, `Snowy`, `Thunderstorm`, `ClearNight`)

```text
SkyPulse/
├── src/
│   ├── components/
│   │   ├── TopBar.jsx              # Floating oval navbar, SkyPulse brand, search & city marquee
│   │   ├── LogoLoop.jsx            # Smooth infinite scrolling quick-city selector
│   │   ├── Footer.jsx              # Theme-aware footer with social links & attribution
│   │   └── ...                     # Hero card, 5-day forecast, metric tiles, weather loops
│   ├── public/
│   │   └── assets/
│   │       ├── SkyPulse-logo.png   # Custom SP cloud & sun brand logo
│   │       └── favicon             # Pixel-tuned site favicon
│   ├── theme/
│   │   ├── day.js                  # Light / Day Material UI palette
│   │   └── night.js                # Dark / Night Material UI palette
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
- **Per-Letter Opacity Wordmark:** Bold **SkyPulse** typography using a blue (`Sky`) to warm amber-gold (`Pulse`) cascading opacity fade.
- **Compact Search & Geolocation:** Search any city worldwide or tap the **My Location** button for instant browser geolocation lookup.
- **Infinite City Marquee:** Interactive scrolling chip bar (`Trichy`, `Chennai`, `Coimbatore`, `Bangalore`, `London`, `New York`, `Tokyo`, `Singapore`, and more) with pause-on-hover and drag support.

### Dynamic Weather UI & Controls
- **Live Climate Loops:** Hero card renders looping CSS/React animations matched to the current weather code (`Sunny`, `Raining`, `Cloudy`, `Misty`, `Snowy`, `Thunderstorm`, `ClearNight`).
- **3D Tactile Infinity Toggle:** Pill-shaped `°C / °F` switcher with a gradient sliding knob.
- **Auto Day / Night Theming:** Switches seamlessly between crisp Day Mode and sleek dark Night Mode based on local time / `is_day`, with a manual toggle button.
- **Spinning Refresh Control:** Tactile refresh button with a 360° spin animation and spam-prevention disabled state while loading.
- **Smart Caching & Auto-Refresh:** Local storage caching, validation, error states, and periodic polling for fresh readings.

---

## APIs Used

**100% Free & Keyless** — No `.env` file or API key setup required.

| Service | Purpose |
| --- | --- |
| **Open-Meteo Geocoding API** | Converts city search queries into latitude & longitude coordinates |
| **Open-Meteo Weather Forecast API** | Fetches live temperature, feels-like, weather codes, `is_day`, and 5-day forecast data |

---

## Live Demo 

- View by clicking this " [SkyPulse](https://skypulse.vercel.app) "

### Preview

![SkyPulse-Light.png](https://github.com/Dark-Vinaal/SkyPulse/blob/main/src/public/assets/SkyPulse-Light.png)
![SkyPulse-Dark.png](https://github.com/Dark-Vinaal/SkyPulse/blob/main/src/public/assets/SkyPulse-Dark.png)

---

## Local Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Dark-Vinaal/SkyPulse.git](https://github.com/Dark-Vinaal/SkyPulse.git)
   cd SkyPulse
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## Deployment

- **Source Code:** Push clean source files to GitHub with `.gitignore` excluding `node_modules/`, `dist/`, `.env*`, editor configs, and logs.
- **Hosting:** Deploy directly to **Netlify**, **Vercel**, or **GitHub Pages** as a static Vite SPA — zero environment variables required.

---

## 📄 License

This project is released under the **MIT License**,

- ✔ You can use it  
- ✔ You can modify it  
- ✔ You can share it  
- ✔ You can contribute  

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

> ⭐ If you found this project useful, consider giving it a star and sharing it with fellow developers!

---
