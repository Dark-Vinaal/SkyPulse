import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { Box, Container, Skeleton, ThemeProvider, CssBaseline } from "@mui/material";
import dayTheme from "./theme/day";
import nightTheme from "./theme/night";
import TopBar from "./components/TopBar";
import HeroSection from "./components/HeroSection";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";
import CurrentConditions from "./components/CurrentConditions";
import SunriseSunset from "./components/SunriseSunset";
import HourlyDetails from "./components/HourlyDetails";
import ExtraInsights from "./components/ExtraInsights";
import Footer from "./components/Footer";
import { findCity, getWeather } from "./services/weatherApi";
const DEFAULT_CITY = "Tiruchirappalli, TN";
const STORAGE_KEY = "lastCity";
const AUTO_REFRESH_MS = 10 * 60 * 1000;
function resolveIsDay(weather) {
  if (weather?.current?.is_day === 1) return true;
  if (weather?.current?.is_day === 0) return false;
  const currentTime = weather?.current?.time
    ? new Date(weather.current.time)
    : null;
  const sunrise = weather?.daily?.sunrise?.[0]
    ? new Date(weather.daily.sunrise[0])
    : null;
  const sunset = weather?.daily?.sunset?.[0]
    ? new Date(weather.daily.sunset[0])
    : null;
  if (currentTime && sunrise && sunset) {
    return currentTime >= sunrise && currentTime < sunset;
  }
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18;
}
export default function App() {
  const [cityInput, setCityInput] = useState("");
  const [unit, setUnit] = useState("C");
  const [themeOverride, setThemeOverride] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");
  const [place, setPlace] = useState(null);
  const [weather, setWeather] = useState(null);
  const activePlaceRef = useRef(null);
  const autoIsDay = useMemo(() => resolveIsDay(weather), [weather]);
  const isDayMode =
    themeOverride === "light"
      ? true
      : themeOverride === "dark"
      ? false
      : autoIsDay;
  const activeTheme = isDayMode ? dayTheme : nightTheme;
  const formatUpdatedTime = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    return `Updated ${hh}:${mm}`;
  };
  const loadByCoords = useCallback(async (targetPlace, saveToStorage = true) => {
    setLoading(true);
    setError("");
    try {
      const data = await getWeather(targetPlace.latitude, targetPlace.longitude);
      setPlace(targetPlace);
      setWeather(data);
      activePlaceRef.current = targetPlace;
      setLastUpdated(formatUpdatedTime());
      setThemeOverride(null); 
      if (saveToStorage && targetPlace.name) {
        localStorage.setItem(STORAGE_KEY, targetPlace.name);
      }
    } catch (err) {
      setError(err.message || "Network problem. Check your connection.");
    } finally {
      setLoading(false);
    }
  }, []);
  const searchCity = useCallback(
    async (query) => {
      const trimmed = query.trim();
      if (!trimmed) {
        setError("Type a city name.");
        return;
      }
      setLoading(true);
      setError("");
      try {
        const found = await findCity(trimmed);
        await loadByCoords(found, true);
      } catch (err) {
        setError(err.message || "City not found.");
        setLoading(false);
      }
    },
    [loadByCoords]
  );
  useEffect(() => {
    const savedCity = localStorage.getItem(STORAGE_KEY);
    const initialQuery = savedCity && savedCity.trim() ? savedCity : DEFAULT_CITY;
    searchCity(initialQuery);
  }, [searchCity]);
  useEffect(() => {
    const interval = setInterval(() => {
      if (!document.hidden && activePlaceRef.current) {
        loadByCoords(activePlaceRef.current, false);
      }
    }, AUTO_REFRESH_MS);
    return () => clearInterval(interval);
  }, [loadByCoords]);
  const handleSubmit = (e) => {
    e.preventDefault();
    searchCity(cityInput);
  };
  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        loadByCoords(
          {
            name: "Current Location",
            admin1: "",
            country: "",
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          },
          false
        );
      },
      () => {
        setError("Unable to retrieve your location.");
        setLoading(false);
      }
    );
  };
  const handleRefresh = () => {
    if (activePlaceRef.current) {
      loadByCoords(activePlaceRef.current, false);
    } else {
      searchCity(cityInput || DEFAULT_CITY);
    }
  };
  const handleToggleUnit = useCallback(() => {
    setUnit((prev) => (prev === "C" ? "F" : "C"));
  }, []);
  const handleToggleTheme = () => {
    setThemeOverride((prev) => {
      const current =
        prev === "light" ? true : prev === "dark" ? false : autoIsDay;
      return current ? "dark" : "light";
    });
  };
  const today = weather?.daily
    ? {
        temperature_2m_max: weather.daily.temperature_2m_max?.[0],
        temperature_2m_min: weather.daily.temperature_2m_min?.[0],
        sunrise: weather.daily.sunrise?.[0],
        sunset: weather.daily.sunset?.[0],
        uv_index_max: weather.daily.uv_index_max?.[0],
        precipitation_probability_max: weather.daily.precipitation_probability_max?.[0],
      }
    : null;
  return (
    <ThemeProvider theme={activeTheme}>
      <CssBaseline />
      <Container
        maxWidth="lg"
        sx={{
          py: { xs: 2, sm: 3, md: 4 },
          px: { xs: 1.5, sm: 2.5, md: 3 },
          display: "flex",
          flexDirection: "column",
          gap: { xs: 2, sm: 2.5 },
        }}
      >
        <TopBar
          cityInput={cityInput}
          onCityInputChange={setCityInput}
          onSubmit={handleSubmit}
          onGeolocate={handleGeolocate}
          onQuickCity={(q) => {
            setCityInput(q);
            searchCity(q);
          }}
          onRefresh={handleRefresh}
          loading={loading}
          lastUpdated={lastUpdated}
          error={error}
          isDayMode={isDayMode}
          onToggleTheme={handleToggleTheme}
        />
        {loading && !weather ? (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "1.45fr 1fr" },
              gap: { xs: 2, sm: 2.5 },
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              <Skeleton variant="rounded" height={220} sx={{ borderRadius: 6 }} />
              <Skeleton variant="rounded" height={170} sx={{ borderRadius: 6 }} />
              <Skeleton variant="rounded" height={210} sx={{ borderRadius: 6 }} />
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              <Skeleton variant="rounded" height={280} sx={{ borderRadius: 6 }} />
              <Skeleton variant="rounded" height={300} sx={{ borderRadius: 6 }} />
            </Box>
          </Box>
        ) : (
          weather &&
          place && (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", lg: "1.45fr 1fr" },
                gap: { xs: 2, sm: 2.5 },
                alignItems: "start",
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 2, sm: 2.5 }, minWidth: 0 }}>
                <HeroSection
                  place={place}
                  current={weather.current}
                  today={today}
                  unit={unit}
                  onToggleUnit={handleToggleUnit}
                  isDayMode={isDayMode}
                />
                <HourlyForecast hourly={weather.hourly} unit={unit} />
                <HourlyDetails hourly={weather.hourly} />
                <ExtraInsights current={weather.current} today={today} />
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 2, sm: 2.5 }, minWidth: 0 }}>
                <DailyForecast daily={weather.daily} unit={unit} />
                <CurrentConditions
                  current={weather.current}
                  today={today}
                  unit={unit}
                />
                <SunriseSunset today={today} />
              </Box>
            </Box>
          )
        )}

        <Footer />
      </Container>
    </ThemeProvider>
  );
}
