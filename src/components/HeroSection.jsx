import React from "react";
import { Card, CardContent, Box, Typography, Chip, useTheme } from "@mui/material";
import AnimatedWeatherIcon from "./AnimatedWeatherIcon";
import InfinityUnitToggle from "./InfinityUnitToggle";
import { convertTemp, getWeatherInfo } from "../services/weatherApi";

export default function HeroSection({
  place,
  current,
  today,
  unit,
  onToggleUnit,
  isDayMode,
}) {
  const theme = useTheme();
  const surface = theme.climate.surface;
  const isLight = theme.palette.mode === "light";

  const weatherInfo = getWeatherInfo(current.weather_code);
  const currentTemp = convertTemp(current.temperature_2m, unit);
  const feelsLike = convertTemp(current.apparent_temperature, unit);
  const highTemp = convertTemp(today?.temperature_2m_max, unit);
  const lowTemp = convertTemp(today?.temperature_2m_min, unit);
  const locationSubtitle = [place.admin1, place.country]
    .filter(Boolean)
    .join(", ");
  const isDayFlag = isDayMode ? 1 : 0;

  return (
    <Card
      sx={{
        position: "relative",
        overflow: "hidden",
        background: surface.heroBg,
        backgroundColor: "transparent",
        transition:
          "background 0.45s ease, border-color 0.35s ease, box-shadow 0.35s ease",
      }}
    >
      <CardContent
        sx={{
          position: "relative",
          zIndex: 2,
          p: { xs: 2.25, sm: 3, md: 3.5 },
          pb: { xs: 2, sm: 2.5 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
            mb: 1.5,
          }}
        >
          <Box>
            <Chip
              label="Now"
              size="small"
              sx={{
                bgcolor: surface.activeBg,
                border: `1px solid ${surface.activeBorder}`,
                color: theme.palette.primary.main,
                fontWeight: 700,
                fontSize: "0.75rem",
                mb: 0.75,
              }}
            />
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                fontSize: { xs: "1.25rem", sm: "1.5rem" },
                color: "text.primary",
                lineHeight: 1.2,
              }}
            >
              {place.name}
            </Typography>
            {locationSubtitle && (
              <Typography
                variant="body2"
                sx={{ fontSize: "0.85rem", mt: 0.25, color: "text.secondary" }}
              >
                {locationSubtitle}
              </Typography>
            )}
          </Box>
          <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                color: "text.primary",
                fontSize: "1.05rem",
              }}
            >
              {weatherInfo.label}
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontSize: "0.85rem", color: "text.secondary" }}
            >
              Feels like {feelsLike}°{unit}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
            my: { xs: 1, sm: 1.5 },
          }}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", gap: { xs: 1.25, sm: 2 } }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "3.75rem", sm: "4.75rem", md: "5.5rem" },
                fontWeight: 800,
                lineHeight: 1,
                color: "text.primary",
                letterSpacing: "-0.04em",
              }}
            >
              {currentTemp}°
            </Typography>
            <InfinityUnitToggle unit={unit} onToggle={onToggleUnit} />
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <AnimatedWeatherIcon
              icon={weatherInfo.icon}
              isDay={isDayFlag}
              size={86}
            />
          </Box>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 1 }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: isLight ? "text.primary" : "#dbeafe",
            }}
          >
            High {highTemp}° · Low {lowTemp}°
          </Typography>
        </Box>
      </CardContent>
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          height: 6,
          width: "100%",
          background:
            "linear-gradient(90deg, rgba(100,181,246,0.5) 0%, rgba(255,213,79,0.58) 50%, rgba(174,213,129,0.48) 100%)",
        }}
      />
    </Card>
  );
}
