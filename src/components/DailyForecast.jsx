import React, { useEffect, useRef } from "react";
import { Card, CardContent, Box, Typography, useTheme } from "@mui/material";
import AnimatedWeatherIcon from "./AnimatedWeatherIcon";
import { convertTemp, getWeatherInfo } from "../services/weatherApi";

function getLocalDateKey(isoStr) {
  if (typeof isoStr === "string" && isoStr.length >= 10) {
    return isoStr.slice(0, 10);
  }
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export default function DailyForecast({ daily, currentTime, unit }) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  const surface = theme.climate.surface;
  const scrollRef = useRef(null);
  const todayRef = useRef(null);

  const todayKey = getLocalDateKey(currentTime);

  useEffect(() => {
    const container = scrollRef.current;
    const todayEl = todayRef.current;
    if (!container || !todayEl) return;
    const targetLeft = Math.max(0, todayEl.offsetLeft - 88);
    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, [daily?.time?.[0], todayKey]);

  if (!daily || !daily.time) return null;

  const todayIdx = daily.time.findIndex((d) => d === todayKey);
  const resolvedTodayIdx = todayIdx >= 0 ? todayIdx : Math.min(3, daily.time.length - 1);

  return (
    <Card>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1.75,
            gap: 1,
          }}
        >
          <Typography variant="h6" sx={{ color: "text.primary" }}>
            Daily forecast
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            Past 3 days · Today · Next 7 days
          </Typography>
        </Box>
        <Box
          ref={scrollRef}
          sx={{
            display: "flex",
            gap: { xs: 1.25, sm: 1.5 },
            overflowX: "auto",
            pb: 1,
            scrollSnapType: "x proximity",
            "&::-webkit-scrollbar": { height: 6 },
            "&::-webkit-scrollbar-track": { bgcolor: "transparent" },
            "&::-webkit-scrollbar-thumb": {
              bgcolor: isLight
                ? "rgba(15,23,42,0.18)"
                : "rgba(255,255,255,0.18)",
              borderRadius: 999,
            },
          }}
        >
          {daily.time.map((dateStr, idx) => {
            const date = new Date(`${dateStr}T00:00:00`);
            const isToday = idx === resolvedTodayIdx;
            const isTomorrow = idx === resolvedTodayIdx + 1;
            const isPast = idx < resolvedTodayIdx;

            const dayLabel = isToday
              ? "Today"
              : isTomorrow
              ? "Tomorrow"
              : date.toLocaleDateString([], { weekday: "short" });
            const dateLabel = date.toLocaleDateString([], {
              month: "short",
              day: "numeric",
            });
            const info = getWeatherInfo(daily.weather_code[idx]);
            const precip = Math.round(daily.precipitation_probability_max?.[idx] ?? 0);
            const maxT = convertTemp(daily.temperature_2m_max[idx], unit);
            const minT = convertTemp(daily.temperature_2m_min[idx], unit);

            return (
              <Box
                key={dateStr}
                ref={isToday ? todayRef : null}
                sx={{
                  minWidth: { xs: 82, sm: 92 },
                  flexShrink: 0,
                  scrollSnapAlign: "start",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 0.75,
                  py: 1.5,
                  px: 1.1,
                  borderRadius: "18px",
                  opacity: isPast ? 0.72 : 1,
                  background: isToday ? surface.activeBg : surface.tileBg,
                  border: `1px solid ${
                    isToday ? surface.activeBorder : surface.border
                  }`,
                  transition: "background 0.35s ease, border-color 0.35s ease",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: isToday ? 700 : 600,
                    color: isToday
                      ? theme.palette.primary.main
                      : "text.primary",
                    fontSize: "0.8rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  {dayLabel}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    fontSize: "0.7rem",
                    mt: -0.5,
                    whiteSpace: "nowrap",
                  }}
                >
                  {dateLabel}
                </Typography>
                <AnimatedWeatherIcon icon={info.icon} isDay={1} size={34} />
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
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    color: "text.primary",
                    fontSize: "0.88rem",
                    whiteSpace: "nowrap",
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
