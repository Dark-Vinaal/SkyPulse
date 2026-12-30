import React from "react";
import { Card, CardContent, Box, Typography, useTheme } from "@mui/material";
import {
  convertTemp,
  getUvCategory,
  getWindDirectionLabel,
} from "../services/weatherApi";
export default function CurrentConditions({ current, today, unit }) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  const windSpeed = Math.round(current.wind_speed_10m ?? 0);
  const windDir = getWindDirectionLabel(current.wind_direction_10m);
  const humidity = Math.round(current.relative_humidity_2m ?? 0);
  const dewPoint = convertTemp(current.dew_point_2m, unit);
  const uv = Math.round(today?.uv_index_max ?? 0);
  const uvLabel = getUvCategory(uv);
  const pressure = Math.round(current.surface_pressure ?? 1013);
  const pressureNorm = Math.min(1, Math.max(0, (pressure - 970) / 80));
  const arcLength = 126;
  const dashOffset = arcLength * (1 - pressureNorm);
  const tileSx = {
    padding: "18px 20px",
    borderRadius: "20px",
    bgcolor: isLight ? "rgba(15, 23, 42, 0.03)" : "rgba(255, 255, 255, 0.03)",
    border: "1px solid",
    borderColor: "divider",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "12px",
    minHeight: "132px",
  };
  return (
    <Card>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography variant="h6" sx={{ mb: 1.75, color: "text.primary" }}>
          Current conditions
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: { xs: 1.25, sm: 1.75 },
          }}
        >
          <Box sx={tileSx}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <Typography
                variant="body2"
                sx={{ fontSize: "0.8rem", fontWeight: 600, color: "text.secondary" }}
              >
                Wind
              </Typography>
              <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
                <path
                  d="M16 3C21 3 26 7 27 13C28 19 23 26 17 28C11 30 5 25 4 18C3 11 10 3 16 3Z"
                  fill={
                    isLight
                      ? "rgba(30, 136, 229, 0.16)"
                      : "rgba(100, 181, 246, 0.22)"
                  }
                />
                <text
                  x="16"
                  y="19"
                  textAnchor="middle"
                  fill={isLight ? "#1565c0" : "#90caf9"}
                  fontSize="10"
                  fontWeight="700"
                >
                  {windDir}
                </text>
              </svg>
            </Box>
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  fontSize: { xs: "1.25rem", sm: "1.5rem" },
                }}
              >
                {windSpeed}{" "}
                <Box
                  component="span"
                  sx={{
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    color: "text.secondary",
                  }}
                >
                  km/h
                </Box>
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                From {windDir}
              </Typography>
            </Box>
          </Box>
          <Box sx={tileSx}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography
                variant="body2"
                sx={{ fontSize: "0.8rem", fontWeight: 600, color: "text.secondary" }}
              >
                Humidity
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: isLight ? "#0284c7" : "#4fc3f7",
                  fontWeight: 600,
                }}
              >
                Dew {dewPoint}°{unit}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 1.5,
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  fontSize: { xs: "1.25rem", sm: "1.5rem" },
                }}
              >
                {humidity}%
              </Typography>
              <Box
                sx={{
                  width: 14,
                  height: 44,
                  borderRadius: "999px",
                  bgcolor: isLight
                    ? "rgba(15, 23, 42, 0.1)"
                    : "rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  alignItems: "flex-end",
                  overflow: "hidden",
                  p: "2px",
                  flexShrink: 0,
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: `${Math.max(12, humidity)}%`,
                    borderRadius: "999px",
                    bgcolor: isLight ? "#0284c7" : "#4fc3f7",
                    transition: "height 0.4s ease",
                  }}
                />
              </Box>
            </Box>
          </Box>
          <Box sx={tileSx}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <Typography
                variant="body2"
                sx={{ fontSize: "0.8rem", fontWeight: 600, color: "text.secondary" }}
              >
                UV index
              </Typography>
              <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
                <path
                  d="M16 3C19 3 21 5 23 5C25 5 27 7 27 9C27 11 29 13 29 16C29 19 27 21 27 23C27 25 25 27 23 27C21 27 19 29 16 29C13 29 11 27 9 27C7 27 5 25 5 23C5 21 3 19 3 16C3 13 5 11 5 9C5 7 7 5 9 5C11 5 13 3 16 3Z"
                  fill={
                    isLight
                      ? "rgba(85, 139, 47, 0.14)"
                      : "rgba(220, 237, 200, 0.22)"
                  }
                  stroke={isLight ? "#558b2f" : "#aed581"}
                  strokeWidth="1.5"
                />
              </svg>
            </Box>
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  fontSize: { xs: "1.25rem", sm: "1.5rem" },
                }}
              >
                {uv}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: isLight ? "#558b2f" : "#aed581",
                  fontWeight: 600,
                }}
              >
                {uvLabel}
              </Typography>
            </Box>
          </Box>
          <Box sx={tileSx}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <Typography
                variant="body2"
                sx={{ fontSize: "0.8rem", fontWeight: 600, color: "text.secondary" }}
              >
                Pressure
              </Typography>
              <svg width="48" height="28" viewBox="0 0 56 32" aria-hidden="true">
                <path
                  d="M8 28 A 20 20 0 0 1 48 28"
                  fill="none"
                  stroke={
                    isLight
                      ? "rgba(15,23,42,0.12)"
                      : "rgba(255,255,255,0.12)"
                  }
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M8 28 A 20 20 0 0 1 48 28"
                  fill="none"
                  stroke={isLight ? "#f59e0b" : "#ffd54f"}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={arcLength}
                  strokeDashoffset={dashOffset}
                />
              </svg>
            </Box>
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  fontSize: { xs: "1.25rem", sm: "1.5rem" },
                }}
              >
                {pressure}
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                hPa / mBar
              </Typography>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
