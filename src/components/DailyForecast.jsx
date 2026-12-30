import React from "react";
import { Card, CardContent, Box, Typography, useTheme } from "@mui/material";
import WeatherIcon from "./WeatherIcon";
import { convertTemp, getWeatherInfo } from "../services/weatherApi";
export default function DailyForecast({ daily, unit }) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  if (!daily || !daily.time) return null;
  return (
    <Card>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography variant="h6" sx={{ mb: 1.5, color: "text.primary" }}>
          5-day forecast
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {daily.time.map((dateStr, idx) => {
            const date = new Date(`${dateStr}T00:00:00`);
            const dayLabel =
              idx === 0
                ? "Today"
                : date.toLocaleDateString([], {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  });
            const info = getWeatherInfo(daily.weather_code[idx]);
            const maxT = convertTemp(daily.temperature_2m_max[idx], unit);
            const minT = convertTemp(daily.temperature_2m_min[idx], unit);
            return (
              <Box
                key={dateStr}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1.5,
                  px: 1.75,
                  py: 1.25,
                  borderRadius: "16px",
                  bgcolor:
                    idx === 0
                      ? isLight
                        ? "rgba(30, 136, 229, 0.08)"
                        : "rgba(255, 255, 255, 0.05)"
                      : isLight
                      ? "rgba(15, 23, 42, 0.025)"
                      : "rgba(255, 255, 255, 0.02)",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: idx === 0 ? 700 : 500,
                    color: "text.primary",
                    minWidth: { xs: 95, sm: 120 },
                    fontSize: "0.88rem",
                  }}
                >
                  {dayLabel}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <WeatherIcon icon={info.icon} isDay={1} sx={{ fontSize: 22 }} />
                  <Typography
                    variant="caption"
                    sx={{
                      color: "text.secondary",
                      display: { xs: "none", sm: "inline" },
                    }}
                  >
                    {info.label}
                  </Typography>
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    color: "text.primary",
                    fontSize: "0.9rem",
                  }}
                >
                  {maxT}°{" "}
                  <Box
                    component="span"
                    sx={{ color: "text.secondary", fontWeight: 500 }}
                  >
                    / {minT}°
                  </Box>
                </Typography>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
