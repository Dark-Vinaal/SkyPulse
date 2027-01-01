import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { Box, Container, Skeleton, ThemeProvider, CssBaseline } from "@mui/material";
import {
  resolveClimateTokens,
  buildClimateTheme,
} from "./theme/climateResolver";
import TopBar from "./components/TopBar";
import HeroSection from "./components/HeroSection";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";
import CurrentConditions from "./components/CurrentConditions";
import SunriseSunset from "./components/SunriseSunset";
import HourlyDetails from "./components/HourlyDetails";
import InsightsCard from "./components/InsightsCard";
import MoonPhaseCard from "./components/MoonPhaseCard";
import Footer from "./components/Footer";
import WeatherEffectLayer from "./components/weatherEffects/WeatherEffectLayer";
import { findCity, getAirQuality, getWeather } from "./services/weatherApi";

const DEFAULT_CITY = "Tiruchirappalli, TN";
const STORAGE_KEY = "lastCity";
const CARD_MODE_KEY = "cardSurfaceMode";
const AUTO_REFRESH_MS = 10 * 60 * 1000;

function getLocalDateKey(isoStr) {
  if (typeof isoStr === "string" && isoStr.length >= 10) {
    return isoStr.slice(0, 10);
  }
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export default function App() {
  const [cityInput, setCityInput] = useState("");
  const [unit, setUnit] = useState("C");
  const [cardMode, setCardMode] = useState(() => {
    try {
      const saved = localStorage.getItem(CARD_MODE_KEY);
      return saved === "colored" ? "colored" : "glass";
    } catch {
      return "glass";
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");
  const [place, setPlace] = useState(null);
  const [weather, setWeather] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const activePlaceRef = useRef(null);

  const climateTokens = useMemo(
    () => resolveClimateTokens(weather),
    [weather]
  );
  const activeTheme = useMemo(
    () => buildClimateTheme(climateTokens, cardMode),
    [climateTokens, cardMode]
  );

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
      const [data, aqData] = await Promise.all([
        getWeather(targetPlace.latitude, targetPlace.longitude),
        getAirQuality(targetPlace.latitude, targetPlace.longitude),
      ]);
      setPlace(targetPlace);
      setWeather(data);
      setAirQuality(aqData);
      activePlaceRef.current = targetPlace;
      setLastUpdated(formatUpdatedTime());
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

  const handleToggleCardMode = useCallback(() => {
    setCardMode((prev) => {
      const next = prev === "glass" ? "colored" : "glass";
      try {
        localStorage.setItem(CARD_MODE_KEY, next);
      } catch {}
      return next;
    });
  }, []);

  const today = useMemo(() => {
    if (!weather?.daily?.time) return null;
    const todayKey = getLocalDateKey(weather?.current?.time);
    const foundIdx = weather.daily.time.findIndex((d) => d === todayKey);
    const idx = foundIdx >= 0 ? foundIdx : Math.min(3, weather.daily.time.length - 1);
    return {
      temperature_2m_max: weather.daily.temperature_2m_max?.[idx],
      temperature_2m_min: weather.daily.temperature_2m_min?.[idx],
      sunrise: weather.daily.sunrise?.[idx],
      sunset: weather.daily.sunset?.[idx],
      uv_index_max: weather.daily.uv_index_max?.[idx],
      precipitation_probability_max:
        weather.daily.precipitation_probability_max?.[idx],
    };
  }, [weather]);

  return (
    <ThemeProvider theme={activeTheme}>
      <CssBaseline />
      <WeatherEffectLayer climate={climateTokens} />
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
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
          cardMode={cardMode}
          onToggleCardMode={handleToggleCardMode}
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
              <Skeleton variant="rounded" height={170} sx={{ borderRadius: 6 }} />
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              <Skeleton variant="rounded" height={520} sx={{ borderRadius: 6 }} />
              <Skeleton variant="rounded" height={190} sx={{ borderRadius: 6 }} />
              <Skeleton variant="rounded" height={110} sx={{ borderRadius: 6 }} />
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
                alignItems: "stretch",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: { xs: 2, sm: 2.5 },
                  minWidth: 0,
                  height: "100%",
                }}
              >
                <HeroSection
                  place={place}
                  current={weather.current}
                  today={today}
                  unit={unit}
                  onToggleUnit={handleToggleUnit}
                  isDayMode={climateTokens.isDay}
                />
                <HourlyForecast hourly={weather.hourly} unit={unit} />
                <HourlyDetails hourly={weather.hourly} />
                <DailyForecast
                  daily={weather.daily}
                  currentTime={weather.current?.time}
                  unit={unit}
                />
                <InsightsCard
                  current={weather.current}
                  today={today}
                  airQuality={airQuality}
                  isDay={climateTokens.isDay}
                />
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: { xs: 2, sm: 2.5 },
                  minWidth: 0,
                  height: "100%",
                }}
              >
                <CurrentConditions
                  current={weather.current}
                  today={today}
                  airQuality={airQuality}
                  unit={unit}
                />
                <SunriseSunset today={today} />
                <MoonPhaseCard
                  currentTime={weather.current?.time}
                  today={today}
                />
              </Box>
            </Box>
          )
        )}

        <Footer />
      </Container>
    </ThemeProvider>
  );
}
