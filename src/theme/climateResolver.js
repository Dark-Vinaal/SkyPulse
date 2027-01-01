import { createTheme } from "@mui/material/styles";
import morningTheme from "./morning";
import sunnyTheme from "./sunny";
import getCloudTheme from "./cloud";
import getMistTheme from "./mist";
import drizzleTheme from "./drizzle";
import rainTheme from "./rain";
import getSnowTheme from "./snow";
import stormTheme from "./storm";
import nightThemeTokens from "./night";

export function resolveIsDay(weather) {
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

function getLocationHour(weather) {
  const timeStr = weather?.current?.time;
  if (typeof timeStr === "string") {
    const match = timeStr.match(/T(\d{2}):(\d{2})/);
    if (match) {
      return Number(match[1]) + Number(match[2]) / 60;
    }
  }
  const now = new Date();
  return now.getHours() + now.getMinutes() / 60;
}

function applyTemperatureAccent(tokens, tempC) {
  if (tempC === null || tempC === undefined || Number.isNaN(tempC)) {
    return tokens;
  }

  if (tokens.id === "sunny" && tempC >= 31) {
    return {
      ...tokens,
      skyGradient:
        "linear-gradient(170deg, #2d7ed8 0%, #65b0f0 38%, #f8cf86 78%, #f5ab6a 100%)",
      secondary: "#e06d06",
      colored: {
        ...tokens.colored,
        cardBg: "rgba(255, 245, 232, 0.92)",
        heroBg:
          "linear-gradient(145deg, rgba(255, 224, 178, 0.95) 0%, rgba(255, 244, 226, 0.96) 55%, rgba(255, 214, 176, 0.94) 100%)",
        tileBg: "rgba(255, 229, 194, 0.72)",
        border: "rgba(234, 118, 22, 0.28)",
        activeBg: "rgba(234, 118, 22, 0.18)",
        activeBorder: "rgba(234, 118, 22, 0.46)",
        cloudinessBg:
          "linear-gradient(90deg, rgba(255, 204, 150, 0.6) 0%, rgba(255, 245, 232, 0.92) 55%, rgba(255, 222, 168, 0.56) 100%)",
      },
    };
  }

  if (tokens.id === "sunny" && tempC <= 16) {
    return {
      ...tokens,
      skyGradient:
        "linear-gradient(172deg, #1d6ec9 0%, #4b9ae8 46%, #a6d6fa 82%, #e6f4fe 100%)",
      colored: {
        ...tokens.colored,
        cardBg: "rgba(234, 246, 255, 0.92)",
        heroBg:
          "linear-gradient(145deg, rgba(196, 228, 254, 0.95) 0%, rgba(238, 248, 255, 0.96) 100%)",
        tileBg: "rgba(210, 235, 252, 0.74)",
        border: "rgba(21, 101, 192, 0.22)",
        activeBg: "rgba(21, 101, 192, 0.16)",
        activeBorder: "rgba(21, 101, 192, 0.38)",
        cloudinessBg:
          "linear-gradient(90deg, rgba(176, 220, 252, 0.58) 0%, rgba(238, 248, 255, 0.92) 55%, rgba(196, 230, 254, 0.52) 100%)",
      },
    };
  }

  return tokens;
}

export function resolveClimateTokens(weather) {
  const isDay = resolveIsDay(weather);
  const code = weather?.current?.weather_code ?? (isDay ? 0 : 0);
  const tempC = weather?.current?.temperature_2m;
  const hour = getLocationHour(weather);

  let base;
  if ([95, 96, 99].includes(code)) {
    base = stormTheme;
  } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
    base = getSnowTheme(isDay);
  } else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    base = rainTheme;
  } else if ([51, 53, 55, 56, 57].includes(code)) {
    base = drizzleTheme;
  } else if ([45, 48].includes(code)) {
    base = getMistTheme(isDay);
  } else if ([1, 2, 3].includes(code)) {
    base = getCloudTheme(isDay);
  } else if (code === 0) {
    if (!isDay) {
      base = nightThemeTokens;
    } else if (hour >= 5 && hour < 9.5) {
      base = morningTheme;
    } else {
      base = sunnyTheme;
    }
  } else {
    base = isDay ? sunnyTheme : nightThemeTokens;
  }

  return {
    ...applyTemperatureAccent(base, tempC),
    isDay,
  };
}

export function buildClimateTheme(climateTokens, cardMode = "glass") {
  const isGlass = cardMode !== "colored";
  const surface = isGlass ? climateTokens.glass : climateTokens.colored;

  const theme = createTheme({
    palette: {
      mode: climateTokens.mode,
      background: {
        default: climateTokens.mode === "dark" ? "#0b1624" : "#d8eaf9",
        paper: surface.cardBg,
      },
      primary: {
        main: climateTokens.accent,
        light: climateTokens.accentLight,
        dark: climateTokens.accent,
      },
      secondary: {
        main: climateTokens.secondary,
        dark: climateTokens.secondary,
      },
      success: {
        main: climateTokens.success,
        light: climateTokens.success,
      },
      text: {
        primary: climateTokens.textPrimary,
        secondary: climateTokens.textSecondary,
      },
      divider: surface.border,
    },
    typography: {
      fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
      h1: { fontWeight: 700, letterSpacing: "-0.04em" },
      h2: { fontWeight: 700, letterSpacing: "-0.02em" },
      h6: { fontWeight: 600, fontSize: "0.95rem" },
      body2: { color: climateTokens.textSecondary },
    },
    shape: {
      borderRadius: 24,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            minHeight: "100%",
          },
          body: {
            backgroundColor:
              climateTokens.mode === "dark" ? "#09111f" : "#cfe4f7",
            backgroundImage: climateTokens.skyGradient,
            backgroundAttachment: "fixed",
            minHeight: "100vh",
            color: climateTokens.textPrimary,
            WebkitFontSmoothing: "antialiased",
            transition: "background-color 0.55s ease, color 0.35s ease",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            background: surface.cardBg,
            backgroundColor: "transparent",
            backgroundImage: "none",
            backdropFilter: surface.backdrop,
            WebkitBackdropFilter: surface.backdrop,
            border: `1px solid ${surface.border}`,
            borderRadius: 24,
            boxShadow: `${surface.shadow}, ${surface.highlight}`,
            transition:
              "background 0.45s ease, background-color 0.45s ease, border-color 0.35s ease, box-shadow 0.35s ease",
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            fontWeight: 600,
          },
        },
      },
    },
  });

  theme.climate = {
    ...climateTokens,
    cardMode: isGlass ? "glass" : "colored",
    isGlass,
    surface,
  };

  return theme;
}
