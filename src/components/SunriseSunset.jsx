import React from "react";
import { Card, CardContent, Box, Typography, useTheme } from "@mui/material";
export default function SunriseSunset({ today }) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  if (!today || !today.sunrise || !today.sunset) return null;
  const sunriseDate = new Date(today.sunrise);
  const sunsetDate = new Date(today.sunset);
  const now = new Date();
  const formatTime = (d) =>
    d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const totalDay = sunsetDate - sunriseDate;
  const elapsed = now - sunriseDate;
  const progress =
    totalDay > 0 ? Math.min(1, Math.max(0, elapsed / totalDay)) : 0.5;
  const t = progress;
  const sunX = (1 - t) * (1 - t) * 20 + 2 * (1 - t) * t * 140 + t * t * 260;
  const sunY = (1 - t) * (1 - t) * 90 + 2 * (1 - t) * t * 10 + t * t * 90;
  return (
    <Card>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography variant="h6" sx={{ mb: 1.5, color: "text.primary" }}>
          Sunrise & sunset
        </Typography>
        <Box sx={{ width: "100%", overflow: "hidden" }}>
          <svg
            viewBox="0 0 280 110"
            style={{ width: "100%", maxHeight: 120, display: "block" }}
            aria-label="Sun position arc"
          >
            <line
              x1="12"
              y1="90"
              x2="268"
              y2="90"
              stroke={
                isLight ? "rgba(15,23,42,0.14)" : "rgba(255,255,255,0.12)"
              }
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M 20 90 Q 140 10 260 90"
              fill="none"
              stroke={
                isLight
                  ? "rgba(245, 158, 11, 0.45)"
                  : "rgba(255, 213, 79, 0.35)"
              }
              strokeWidth="2.5"
            />
            <circle cx={sunX} cy={sunY} r="8" fill={isLight ? "#f59e0b" : "#ffd54f"} />
            <circle
              cx={sunX}
              cy={sunY}
              r="14"
              fill={
                isLight
                  ? "rgba(245, 158, 11, 0.22)"
                  : "rgba(255, 213, 79, 0.2)"
              }
            />
          </svg>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 1,
          }}
        >
          <Box>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", display: "block" }}
            >
              Dawn / Sunrise
            </Typography>
            <Typography
              variant="body1"
              sx={{ fontWeight: 700, color: "text.primary" }}
            >
              {formatTime(sunriseDate)}
            </Typography>
          </Box>
          <Box sx={{ textAlign: "right" }}>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", display: "block" }}
            >
              Dusk / Sunset
            </Typography>
            <Typography
              variant="body1"
              sx={{ fontWeight: 700, color: "text.primary" }}
            >
              {formatTime(sunsetDate)}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
