const GEOCODING_API_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_API_URL = "https://api.open-meteo.com/v1/forecast";
const AIR_QUALITY_API_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";

export const WEATHER_CODES = {
  0: { label: "Clear", icon: "clear" },
  1: { label: "Mostly clear", icon: "partly_cloudy" },
  2: { label: "Partly cloudy", icon: "partly_cloudy" },
  3: { label: "Mostly cloudy", icon: "cloudy" },
  45: { label: "Fog", icon: "fog" },
  48: { label: "Depositing rime fog", icon: "fog" },
  51: { label: "Light drizzle", icon: "drizzle" },
  53: { label: "Moderate drizzle", icon: "drizzle" },
  55: { label: "Dense drizzle", icon: "drizzle" },
  56: { label: "Freezing drizzle", icon: "sleet" },
  57: { label: "Dense freezing drizzle", icon: "sleet" },
  61: { label: "Light rain", icon: "rain" },
  63: { label: "Moderate rain", icon: "rain" },
  65: { label: "Heavy rain", icon: "heavy_rain" },
  66: { label: "Freezing rain", icon: "sleet" },
  67: { label: "Heavy freezing rain", icon: "sleet" },
  71: { label: "Light snow", icon: "snow" },
  73: { label: "Moderate snow", icon: "snow" },
  75: { label: "Heavy snow", icon: "snow" },
  77: { label: "Snow grains", icon: "snow" },
  80: { label: "Light rain showers", icon: "rain" },
  81: { label: "Moderate rain showers", icon: "rain" },
  82: { label: "Violent rain showers", icon: "heavy_rain" },
  85: { label: "Light snow showers", icon: "snow" },
  86: { label: "Heavy snow showers", icon: "snow" },
  95: { label: "Thunderstorm", icon: "thunder" },
  96: { label: "Thunderstorm with hail", icon: "thunder" },
  99: { label: "Heavy thunderstorm", icon: "thunder" },
};

export function getWeatherInfo(code) {
  return WEATHER_CODES[code] || { label: "Cloudy", icon: "cloudy" };
}

export function convertTemp(celsius, unit = "C") {
  if (celsius === null || celsius === undefined || Number.isNaN(celsius)) {
    return "--";
  }
  const value = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return Math.round(value);
}

export function kmhToMph(kmh) {
  if (kmh === null || kmh === undefined || Number.isNaN(kmh)) return 0;
  return Math.round(kmh * 0.621371 * 10) / 10;
}

export function getWindDirectionLabel(degrees) {
  if (degrees === null || degrees === undefined) return "N";
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(degrees / 45) % 8];
}

export function getUvCategory(uv) {
  if (uv === null || uv === undefined) return "Low";
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very High";
  return "Extreme";
}

export function getAqiInfo(aqi) {
  if (aqi === null || aqi === undefined || Number.isNaN(aqi)) {
    return { label: "N/A", color: "#94a3b8", pct: 0, severe: false };
  }
  const val = Math.round(aqi);
  if (val <= 50) {
    return { label: "Good", color: "#22c55e", pct: Math.max(8, (val / 300) * 100), severe: false };
  }
  if (val <= 100) {
    return { label: "Moderate", color: "#eab308", pct: (val / 300) * 100, severe: false };
  }
  if (val <= 150) {
    return { label: "Sensitive", color: "#f97316", pct: (val / 300) * 100, severe: false };
  }
  if (val <= 200) {
    return { label: "Poor", color: "#ef4444", pct: (val / 300) * 100, severe: true };
  }
  return { label: "Hazardous", color: "#a855f7", pct: Math.min(100, (val / 300) * 100), severe: true };
}

export function getPollenLevel(value) {
  if (value === null || value === undefined || Number.isNaN(value) || value <= 0) {
    return "None";
  }
  if (value < 15) return "Low";
  if (value < 90) return "Moderate";
  return "High";
}

export function getDewPointComfort(dewC) {
  if (dewC === null || dewC === undefined || Number.isNaN(dewC)) return "Comfortable";
  if (dewC < 10) return "Dry";
  if (dewC < 16) return "Comfortable";
  if (dewC < 20) return "Humid";
  if (dewC < 24) return "Muggy";
  return "Oppressive";
}

export function getVisibilityInfo(meters) {
  if (meters === null || meters === undefined || Number.isNaN(meters)) {
    return { km: "--", label: "Unavailable" };
  }
  const km = meters / 1000;
  let label = "Excellent";
  if (km < 2) label = "Poor";
  else if (km < 6) label = "Moderate";
  else if (km < 12) label = "Good";
  return { km: km.toFixed(km >= 10 ? 1 : 2), label };
}

export async function findCity(name) {
  const trimmed = name.trim();
  if (!trimmed) {
    throw new Error("Type a city name.");
  }
  const url = `${GEOCODING_API_URL}?name=${encodeURIComponent(trimmed)}&count=1&language=en&format=json`;
  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error("Network problem. Check your connection.");
  }
  if (!response.ok) {
    throw new Error("Network problem. Check your connection.");
  }
  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error("City not found.");
  }
  const place = data.results[0];
  return {
    name: place.name,
    admin1: place.admin1 || "",
    country: place.country || "",
    latitude: place.latitude,
    longitude: place.longitude,
  };
}

export async function getWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "precipitation",
      "weather_code",
      "surface_pressure",
      "wind_speed_10m",
      "wind_direction_10m",
      "dew_point_2m",
      "cloud_cover",
      "visibility",
    ].join(","),
    hourly: [
      "temperature_2m",
      "relative_humidity_2m",
      "precipitation_probability",
      "precipitation",
      "weather_code",
      "wind_speed_10m",
      "wind_direction_10m",
    ].join(","),
    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "sunrise",
      "sunset",
      "uv_index_max",
      "precipitation_probability_max",
      "precipitation_sum",
      "wind_speed_10m_max",
    ].join(","),
    timezone: "auto",
    past_days: "3",
    forecast_days: "8",
  });
  const url = `${FORECAST_API_URL}?${params.toString()}`;
  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error("Network problem. Check your connection.");
  }
  if (!response.ok) {
    throw new Error("Network problem. Check your connection.");
  }
  return response.json();
}

export async function getAirQuality(lat, lon) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: [
      "us_aqi",
      "pm2_5",
      "pm10",
      "ozone",
      "nitrogen_dioxide",
      "sulphur_dioxide",
      "alder_pollen",
      "birch_pollen",
      "grass_pollen",
      "ragweed_pollen",
    ].join(","),
    timezone: "auto",
  });
  const url = `${AIR_QUALITY_API_URL}?${params.toString()}`;
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
