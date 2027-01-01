import React from "react";
import { Card, CardContent, Box, Typography, useTheme } from "@mui/material";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";
import EcoRoundedIcon from "@mui/icons-material/ParkRounded";
import GrassRoundedIcon from "@mui/icons-material/GrassRounded";
import SpaRoundedIcon from "@mui/icons-material/SpaRounded";
import WaterDropRoundedIcon from "@mui/icons-material/WaterDropRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import AirRoundedIcon from "@mui/icons-material/AirRounded";
import ThermostatRoundedIcon from "@mui/icons-material/ThermostatRounded";
import {
  convertTemp,
  getAqiInfo,
  getDewPointComfort,
  getPollenLevel,
  getUvCategory,
  getVisibilityInfo,
  getWindDirectionLabel,
  kmhToMph,
} from "../services/weatherApi";

export default function CurrentConditions({ current, today, airQuality, unit }) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  const surface = theme.climate.surface;
  const humidityColor = theme.climate.humidityAccent;
  const uvColor = theme.palette.success.main;
  const pressureColor = theme.palette.secondary.main;

  const windKmh = Math.round(current.wind_speed_10m ?? 0);
  const windMph = kmhToMph(current.wind_speed_10m ?? 0);
  const windDir = getWindDirectionLabel(current.wind_direction_10m);
  const humidity = Math.round(current.relative_humidity_2m ?? 0);
  const dewPointC = current.dew_point_2m;
  const dewPoint = convertTemp(dewPointC, unit);
  const dewComfort = getDewPointComfort(dewPointC);
  const uv = Math.round(today?.uv_index_max ?? 0);
  const uvLabel = getUvCategory(uv);
  const pressure = Math.round(current.surface_pressure ?? 1013);
  const pressureNorm = Math.min(1, Math.max(0, (pressure - 970) / 80));
  const arcLength = 126;
  const dashOffset = arcLength * (1 - pressureNorm);
  const precipMm = Number(current?.precipitation ?? 0).toFixed(1);
  const rainChance = Math.round(today?.precipitation_probability_max ?? 0);
  const cloudCover = Math.round(current?.cloud_cover ?? 0);
  const visibilityInfo = getVisibilityInfo(current?.visibility);

  const aq = airQuality?.current || {};
  const aqiVal = aq.us_aqi ?? null;
  const aqiInfo = getAqiInfo(aqiVal);
  const treePollen = getPollenLevel(
    Math.max(aq.alder_pollen ?? 0, aq.birch_pollen ?? 0)
  );
  const grassPollen = getPollenLevel(aq.grass_pollen);
  const ragweedPollen = getPollenLevel(aq.ragweed_pollen);

  const tileSx = {
    padding: "16px 18px",
    borderRadius: "20px",
    background: surface.tileBg,
    border: `1px solid ${surface.border}`,
    boxShadow: surface.highlight,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "10px",
    minHeight: "120px",
    transition: "background 0.35s ease, border-color 0.35s ease",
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
            gap: { xs: 1.25, sm: 1.5 },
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
                  fill={surface.activeBg}
                />
                <text
                  x="16"
                  y="19"
                  textAnchor="middle"
                  fill={theme.palette.primary.main}
                  fontSize="10"
                  fontWeight="700"
                >
                  {windDir}
                </text>
              </svg>
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  fontSize: { xs: "1.02rem", sm: "1.12rem" },
                  lineHeight: 1.25,
                }}
              >
                {windKmh}{" "}
                <Box component="span" sx={{ fontSize: "0.74rem", fontWeight: 500, color: "text.secondary" }}>
                  km/h
                </Box>
                <Box component="span" sx={{ mx: 0.6, color: "text.secondary", fontWeight: 400 }}>
                  ·
                </Box>
                {windMph}{" "}
                <Box component="span" sx={{ fontSize: "0.74rem", fontWeight: 500, color: "text.secondary" }}>
                  mph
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
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 1.5,
              }}
            >
              <Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    color: "text.primary",
                    fontSize: { xs: "1.25rem", sm: "1.45rem" },
                  }}
                >
                  {humidity}%
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  Relative
                </Typography>
              </Box>
              <Box
                sx={{
                  width: 14,
                  height: 44,
                  borderRadius: "999px",
                  bgcolor: surface.barTrack,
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
                    bgcolor: humidityColor,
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
                      ? "rgba(85, 139, 47, 0.16)"
                      : "rgba(220, 237, 200, 0.2)"
                  }
                  stroke={uvColor}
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
                  fontSize: { xs: "1.25rem", sm: "1.45rem" },
                }}
              >
                {uv}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: uvColor,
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
                  stroke={surface.barTrack}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M8 28 A 20 20 0 0 1 48 28"
                  fill="none"
                  stroke={pressureColor}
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
                  fontSize: { xs: "1.25rem", sm: "1.45rem" },
                }}
              >
                {pressure}
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                hPa / mBar
              </Typography>
            </Box>
          </Box>

          <Box sx={tileSx}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Typography
                variant="body2"
                sx={{ fontSize: "0.8rem", fontWeight: 600, color: "text.secondary" }}
              >
                Precipitation
              </Typography>
              <WaterDropRoundedIcon sx={{ fontSize: 18, color: theme.palette.primary.main }} />
            </Box>
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  fontSize: { xs: "1.25rem", sm: "1.45rem" },
                }}
              >
                {precipMm}{" "}
                <Box component="span" sx={{ fontSize: "0.8rem", fontWeight: 500, color: "text.secondary" }}>
                  mm
                </Box>
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                {rainChance}% chance today
              </Typography>
            </Box>
          </Box>

          <Box sx={tileSx}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Typography
                variant="body2"
                sx={{ fontSize: "0.8rem", fontWeight: 600, color: "text.secondary" }}
              >
                AQI
              </Typography>
              <AirRoundedIcon sx={{ fontSize: 18, color: aqiInfo.color }} />
            </Box>
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  fontSize: { xs: "1.18rem", sm: "1.32rem" },
                  mb: 0.75,
                }}
              >
                {aqiInfo.label}{" "}
                <Box component="span" sx={{ fontSize: "0.82rem", fontWeight: 600, color: aqiInfo.color }}>
                  ({aqiVal !== null ? Math.round(aqiVal) : "--"})
                </Box>
              </Typography>
              <Box
                sx={{
                  width: "100%",
                  height: 6,
                  borderRadius: "999px",
                  bgcolor: surface.barTrack,
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    width: `${aqiInfo.pct}%`,
                    height: "100%",
                    borderRadius: "999px",
                    bgcolor: aqiInfo.color,
                    transition: "width 0.4s ease",
                  }}
                />
              </Box>
            </Box>
          </Box>

          <Box sx={tileSx}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Typography
                variant="body2"
                sx={{ fontSize: "0.8rem", fontWeight: 600, color: "text.secondary" }}
              >
                Dew point
              </Typography>
              <ThermostatRoundedIcon sx={{ fontSize: 18, color: humidityColor }} />
            </Box>
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  fontSize: { xs: "1.25rem", sm: "1.45rem" },
                }}
              >
                {dewPoint}°{unit}
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                {dewComfort}
              </Typography>
            </Box>
          </Box>

          <Box sx={tileSx}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Typography
                variant="body2"
                sx={{ fontSize: "0.8rem", fontWeight: 600, color: "text.secondary" }}
              >
                Visibility
              </Typography>
              <VisibilityRoundedIcon sx={{ fontSize: 18, color: theme.palette.primary.main }} />
            </Box>
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  fontSize: { xs: "1.2rem", sm: "1.4rem" },
                }}
              >
                {visibilityInfo.km}{" "}
                <Box component="span" sx={{ fontSize: "0.8rem", fontWeight: 500, color: "text.secondary" }}>
                  km
                </Box>
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                {visibilityInfo.label}
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              gridColumn: "1 / -1",
              padding: "16px 18px",
              borderRadius: "20px",
              background: surface.tileBg,
              border: `1px solid ${surface.border}`,
              boxShadow: surface.highlight,
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "0.8rem", fontWeight: 600, color: "text.secondary" }}
            >
              Pollen
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: 1,
                textAlign: "center",
              }}
            >
              {[
                { label: "Tree", value: treePollen, icon: <EcoRoundedIcon sx={{ fontSize: 22 }} /> },
                { label: "Grass", value: grassPollen, icon: <GrassRoundedIcon sx={{ fontSize: 22 }} /> },
                { label: "Ragweed", value: ragweedPollen, icon: <SpaRoundedIcon sx={{ fontSize: 22 }} /> },
              ].map((item) => (
                <Box
                  key={item.label}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 0.4,
                  }}
                >
                  <Box
                    sx={{
                      color:
                        item.value === "None"
                          ? "text.secondary"
                          : item.value === "High"
                          ? "#f87171"
                          : item.value === "Moderate"
                          ? theme.palette.secondary.main
                          : theme.palette.success.main,
                      opacity: item.value === "None" ? 0.55 : 1,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 700, color: "text.primary", fontSize: "0.86rem" }}
                  >
                    {item.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Box
            sx={{
              gridColumn: "1 / -1",
              padding: "14px 18px",
              borderRadius: "20px",
              background: surface.cloudinessBg,
              border: `1px solid ${surface.border}`,
              boxShadow: surface.highlight,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CloudRoundedIcon
                  sx={{ color: isLight ? "#475569" : "#b0c4d8", fontSize: 20 }}
                />
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 600, color: "text.primary", fontSize: "0.88rem" }}
                >
                  Cloudiness
                </Typography>
              </Box>
              <Typography
                variant="body1"
                sx={{ fontWeight: 800, color: "text.primary", fontSize: "1.05rem" }}
              >
                {cloudCover}%
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", fontSize: "0.76rem" }}
              >
                Current sky cover
              </Typography>
            </Box>
            <Box
              sx={{
                width: "100%",
                height: 7,
                borderRadius: "999px",
                bgcolor: surface.barTrack,
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  width: `${Math.max(4, cloudCover)}%`,
                  height: "100%",
                  borderRadius: "999px",
                  background: isLight
                    ? "linear-gradient(90deg, #60a5fa, #94a3b8)"
                    : "linear-gradient(90deg, #7dd3fc, #94a3b8)",
                  transition: "width 0.45s ease",
                }}
              />
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
