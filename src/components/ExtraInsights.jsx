import React from "react";
import { Card, CardContent, Box, Typography, useTheme } from "@mui/material";
import WaterDropRoundedIcon from "@mui/icons-material/WaterDropRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";
function buildWeatherInsight(weatherCode, tempC, rainChance) {
  if (weatherCode >= 95) {
    return "Thunderstorms possible — stay indoors and avoid open areas.";
  }
  if (
    (weatherCode >= 61 && weatherCode <= 67) ||
    (weatherCode >= 80 && weatherCode <= 82)
  ) {
    return "Rain in the area — carry an umbrella and allow extra travel time.";
  }
  if (weatherCode >= 51 && weatherCode <= 57) {
    return "Light drizzle around — a compact umbrella or light jacket helps.";
  }
  if (weatherCode >= 71 && weatherCode <= 77) {
    return "Snowfall expected — dress warmly and watch for slippery roads.";
  }
  if (weatherCode === 45 || weatherCode === 48) {
    return "Foggy conditions — visibility may be reduced during travel.";
  }
  if (rainChance >= 50) {
    return "High chance of showers today — keep rain gear handy.";
  }
  if (rainChance >= 25) {
    return "Light showers possible later — consider carrying a compact umbrella.";
  }
  if (tempC >= 34) {
    return "Very warm conditions — stay hydrated and avoid midday sun.";
  }
  if (tempC >= 28) {
    return "Warm and comfortable — light, breathable clothing is ideal.";
  }
  if (tempC <= 12) {
    return "Cool weather today — layer up if you're heading out.";
  }
  return "Pleasant conditions — great weather for outdoor plans.";
}
export default function ExtraInsights({ current, today }) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  const precipMm = Number(current?.precipitation ?? 0).toFixed(1);
  const rainChance = Math.round(today?.precipitation_probability_max ?? 0);
  const cloudCover = Math.round(current?.cloud_cover ?? 0);
  const insight = buildWeatherInsight(
    current?.weather_code ?? 0,
    current?.temperature_2m ?? 25,
    rainChance
  );
  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: { xs: 2, sm: 2.5 } }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: { xs: 1.5, sm: 2 },
          "@media (max-width: 420px)": {
            gridTemplateColumns: "1fr",
          },
        }}
      >
        <Card sx={{ borderRadius: "24px" }}>
          <CardContent
            sx={{
              p: { xs: 2, sm: 2.5 },
              "&:last-child": { pb: { xs: 2, sm: 2.5 } },
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 1.5,
              minHeight: 132,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <WaterDropRoundedIcon
                sx={{ color: theme.palette.primary.main, fontSize: 20 }}
              />
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, color: "text.secondary" }}
              >
                Precipitation
              </Typography>
            </Box>
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  fontSize: { xs: "1.4rem", sm: "1.65rem" },
                }}
              >
                {precipMm}{" "}
                <Box
                  component="span"
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    color: "text.secondary",
                  }}
                >
                  mm
                </Box>
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                {rainChance}% rain chance today
              </Typography>
            </Box>
          </CardContent>
        </Card>
        <Card sx={{ borderRadius: "24px" }}>
          <CardContent
            sx={{
              p: { xs: 2, sm: 2.5 },
              "&:last-child": { pb: { xs: 2, sm: 2.5 } },
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 1.5,
              minHeight: 132,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AutoAwesomeRoundedIcon
                sx={{ color: isLight ? "#f59e0b" : "#ffd54f", fontSize: 20 }}
              />
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, color: "text.secondary" }}
              >
                Insights
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: "text.primary",
                fontSize: { xs: "0.84rem", sm: "0.88rem" },
                lineHeight: 1.45,
                fontWeight: 500,
              }}
            >
              {insight}
            </Typography>
          </CardContent>
        </Card>
      </Box>
      <Card
        sx={{
          borderRadius: "24px",
          backgroundImage: isLight
            ? "linear-gradient(90deg, rgba(30,136,229,0.06) 0%, rgba(255,255,255,0) 50%, rgba(15,23,42,0.02) 100%)"
            : "linear-gradient(90deg, rgba(100,181,246,0.06) 0%, rgba(25,31,38,0) 50%, rgba(255,255,255,0.03) 100%)",
        }}
      >
        <CardContent
          sx={{
            px: { xs: 2.25, sm: 3 },
            py: { xs: 1.75, sm: 2 },
            "&:last-child": { pb: { xs: 1.75, sm: 2 } },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
            "@media (max-width: 420px)": {
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 0.75,
            },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
            <CloudRoundedIcon
              sx={{ color: isLight ? "#64748b" : "#90a4ae", fontSize: 22 }}
            />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                color: "text.primary",
                fontSize: "0.95rem",
              }}
            >
              Cloudiness
            </Typography>
          </Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              color: "text.primary",
              fontSize: { xs: "1.35rem", sm: "1.5rem" },
            }}
          >
            {cloudCover}%
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", fontSize: "0.84rem" }}
          >
            Current sky cover
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
