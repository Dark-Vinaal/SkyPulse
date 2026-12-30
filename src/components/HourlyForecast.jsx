import React from "react";
import { Card, CardContent, Box, Typography, useTheme } from "@mui/material";
import WeatherIcon from "./WeatherIcon";
import { convertTemp, getWeatherInfo } from "../services/weatherApi";
export default function HourlyForecast({ hourly, unit }) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  if (!hourly || !hourly.time) return null;
  const now = new Date();
  const currentHourIndex = hourly.time.findIndex((t) => new Date(t) >= now);
  const startIndex = currentHourIndex > 0 ? currentHourIndex - 1 : 0;
  const items = hourly.time.slice(startIndex, startIndex + 24);
  return (
    <Card>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography variant="h6" sx={{ mb: 1.75, color: "text.primary" }}>
          Hourly forecast
        </Typography>
        <Box
          sx={{
            display: "flex",
            gap: { xs: 1.25, sm: 1.75 },
            overflowX: "auto",
            pb: 1,
            scrollSnapType: "x proximity",
            "&::-webkit-scrollbar": { height: 6 },
            "&::-webkit-scrollbar-track": { bgcolor: "transparent" },
            "&::-webkit-scrollbar-thumb": {
              bgcolor: isLight
                ? "rgba(15,23,42,0.16)"
                : "rgba(255,255,255,0.12)",
              borderRadius: 999,
            },
          }}
        >
          {items.map((timeStr, idx) => {
            const dataIdx = startIndex + idx;
            const date = new Date(timeStr);
            const isNow = idx === 0;
            const label = isNow
              ? "Now"
              : date.toLocaleTimeString([], { hour: "numeric" });
            const temp = convertTemp(hourly.temperature_2m[dataIdx], unit);
            const precip = hourly.precipitation_probability?.[dataIdx] ?? 0;
            const info = getWeatherInfo(hourly.weather_code[dataIdx]);
            const hour = date.getHours();
            const isDay = hour >= 6 && hour < 19 ? 1 : 0;
            return (
              <Box
                key={timeStr}
                sx={{
                  minWidth: { xs: 62, sm: 68 },
                  flexShrink: 0,
                  scrollSnapAlign: "start",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 1,
                  py: 1.5,
                  px: 1,
                  borderRadius: "18px",
                  bgcolor: isNow
                    ? isLight
                      ? "rgba(30, 136, 229, 0.1)"
                      : "rgba(100, 181, 246, 0.12)"
                    : "transparent",
                  border: isNow
                    ? isLight
                      ? "1px solid rgba(30, 136, 229, 0.25)"
                      : "1px solid rgba(100, 181, 246, 0.28)"
                    : "1px solid transparent",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: isNow ? 700 : 500,
                    color: isNow
                      ? theme.palette.primary.main
                      : "text.secondary",
                    fontSize: "0.78rem",
                  }}
                >
                  {label}
                </Typography>
                <WeatherIcon icon={info.icon} isDay={isDay} sx={{ fontSize: 26 }} />
                <Typography
                  variant="caption"
                  sx={{
                    color: theme.palette.primary.main,
                    fontWeight: 600,
                    minHeight: 16,
                    fontSize: "0.72rem",
                  }}
                >
                  {precip > 0 ? `${precip}%` : ""}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 700,
                    color: "text.primary",
                    fontSize: "0.95rem",
                  }}
                >
                  {temp}°
                </Typography>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
