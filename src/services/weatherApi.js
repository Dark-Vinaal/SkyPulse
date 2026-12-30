const GEOCODING_API_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_API_URL = "https://api.open-meteo.com/v1/forecast";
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
    ].join(","),
    timezone: "auto",
    forecast_days: "5",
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
