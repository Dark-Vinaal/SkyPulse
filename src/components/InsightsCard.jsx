import React from "react";
import { Card, CardContent, Box, Typography, Chip, useTheme } from "@mui/material";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import DirectionsWalkRoundedIcon from "@mui/icons-material/DirectionsWalkRounded";
import UmbrellaRoundedIcon from "@mui/icons-material/UmbrellaRounded";
import HealthAndSafetyRoundedIcon from "@mui/icons-material/HealthAndSafetyRounded";
import NightsStayRoundedIcon from "@mui/icons-material/NightsStayRounded";
import { getAqiInfo } from "../services/weatherApi";

function buildInsightItems({ current, today, airQuality, isDay }) {
  const code = current?.weather_code ?? 0;
  const tempC = current?.temperature_2m ?? 25;
  const windKmh = current?.wind_speed_10m ?? 0;
  const cloudCover = current?.cloud_cover ?? 50;
  const uv = today?.uv_index_max ?? 0;
  const rainChance = today?.precipitation_probability_max ?? 0;
  const aqi = airQuality?.current?.us_aqi ?? null;
  const aqiInfo = getAqiInfo(aqi);

  const isStorm = [95, 96, 99].includes(code);
  const isHeavySnow = [75, 86].includes(code);
  const isRainy =
    [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code);
  const isSnowy = [71, 73, 75, 77, 85, 86].includes(code);
  const isFoggy = code === 45 || code === 48;
  const isBadAir = aqi !== null && aqi >= 151;
  const isDangerousGas =
    (airQuality?.current?.nitrogen_dioxide ?? 0) >= 180 ||
    (airQuality?.current?.sulphur_dioxide ?? 0) >= 180 ||
    (airQuality?.current?.ozone ?? 0) >= 180;

  let safety;
  if (isStorm) {
    safety = {
      title: "Storm safety",
      severity: "warning",
      text: "Heavy thunderstorm nearby — stay indoors, avoid open fields and tall trees, and delay unnecessary travel.",
      icon: "safety",
    };
  } else if (isHeavySnow) {
    safety = {
      title: "Snow alert",
      severity: "warning",
      text: "Heavy snowfall expected — stay indoors when possible, keep warm layers ready, and watch for icy roads.",
      icon: "safety",
    };
  } else if (isBadAir || isDangerousGas) {
    safety = {
      title: "Air quality warning",
      severity: "warning",
      text: `Air quality is ${aqiInfo.label}${
        aqi !== null ? ` (AQI ${Math.round(aqi)})` : ""
      } with elevated pollutants — stay indoors, close windows, and wear a mask if stepping out.`,
      icon: "safety",
    };
  } else if (isRainy || rainChance >= 45) {
    safety = {
      title: "Gear & rain prep",
      severity: "info",
      text: "Carry a sturdy umbrella and water-resistant layer — passing showers are active or likely today.",
      icon: "gear",
    };
  } else if (uv >= 7) {
    safety = {
      title: "Sun & UV protection",
      severity: "info",
      text: `High UV (${Math.round(uv)}) expected — wear SPF 30+ sunscreen, sunglasses, and stay hydrated around midday.`,
      icon: "gear",
    };
  } else {
    safety = {
      title: "Gear & comfort",
      severity: "good",
      text:
        tempC >= 32
          ? "Warm day ahead — breathable fabrics and extra water will keep you comfortable."
          : tempC <= 12
          ? "Chilly conditions — pack a warm jacket or layered outerwear before heading out."
          : "No severe hazards detected — light everyday clothing works well today.",
      icon: "gear",
    };
  }

  let outdoor;
  if (isStorm || isHeavySnow || isBadAir || isDangerousGas) {
    outdoor = {
      title: "Outdoor activities",
      text: "Poor conditions for walking, jogging, or cycling right now. Switch to an indoor workout until conditions clear.",
    };
  } else if (isRainy || isSnowy || isFoggy) {
    outdoor = {
      title: "Outdoor activities",
      text: isFoggy
        ? "Reduced visibility — cyclists and joggers should wear bright reflective gear and take extra caution."
        : "Slippery surfaces outside — short walks are fine with proper gear, though cycling may be risky.",
    };
  } else if (windKmh >= 32) {
    outdoor = {
      title: "Outdoor activities",
      text: "Gusty winds may challenge cycling, though brisk walking and running remain manageable on sheltered routes.",
    };
  } else {
    outdoor = {
      title: "Outdoor activities",
      text: "Great conditions for walking, jogging, or cycling — take advantage of the calm and comfortable weather.",
    };
  }

  let sky;
  if (!isDay && cloudCover <= 25 && !isRainy && !isStorm && !isFoggy && !isSnowy) {
    sky = {
      title: "Astronomy & night sky",
      text: "Clear low-cloud skies tonight — head to a low light pollution area for crisp stargazing and spotting shooting stars or meteors.",
    };
  } else if (!isDay && cloudCover <= 55) {
    sky = {
      title: "Astronomy & night sky",
      text: "Partly clear sky tonight — brief breaks in the clouds may allow moon and bright-planet viewing away from city glare.",
    };
  } else if (!isDay) {
    sky = {
      title: "Astronomy & night sky",
      text: "Cloud cover limits stargazing tonight — check the daily forecast for clearer low-cloud evenings ahead.",
    };
  } else if (cloudCover <= 20 && !isRainy && !isStorm) {
    sky = {
      title: "Tonight's sky preview",
      text: "Clear atmosphere right now — if skies stay calm after dusk, head to a low light pollution spot for stargazing.",
    };
  } else {
    sky = {
      title: "Sky outlook",
      text: `Current cloud cover is ${Math.round(cloudCover)}% — watch for clearer windows later in the evening for outdoor views.`,
    };
  }

  return [outdoor, safety, sky];
}

export default function InsightsCard({ current, today, airQuality, isDay }) {
  const theme = useTheme();
  const surface = theme.climate.surface;
  const items = buildInsightItems({ current, today, airQuality, isDay });

  const renderIcon = (idx, item) => {
    if (idx === 0) {
      return <DirectionsWalkRoundedIcon sx={{ fontSize: 19, color: theme.palette.primary.main }} />;
    }
    if (idx === 1) {
      return item.severity === "warning" ? (
        <HealthAndSafetyRoundedIcon sx={{ fontSize: 19, color: "#f87171" }} />
      ) : (
        <UmbrellaRoundedIcon sx={{ fontSize: 19, color: theme.palette.secondary.main }} />
      );
    }
    return <NightsStayRoundedIcon sx={{ fontSize: 19, color: "#a5b4fc" }} />;
  };

  return (
    <Card
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2, sm: 2.5 },
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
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
            <AutoAwesomeRoundedIcon
              sx={{ color: theme.palette.secondary.main, fontSize: 20 }}
            />
            <Typography variant="h6" sx={{ color: "text.primary" }}>
              Insights
            </Typography>
          </Box>
          <Chip
            label="Live guidance"
            size="small"
            sx={{
              bgcolor: surface.activeBg,
              border: `1px solid ${surface.activeBorder}`,
              color: theme.palette.primary.main,
              fontSize: "0.7rem",
              height: 24,
            }}
          />
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" },
            gap: 1.5,
            flex: 1,
          }}
        >
          {items.map((item, idx) => (
            <Box
              key={item.title}
              sx={{
                p: 1.75,
                borderRadius: "18px",
                background:
                  item.severity === "warning"
                    ? "rgba(239, 68, 68, 0.14)"
                    : surface.tileBg,
                border: `1px solid ${
                  item.severity === "warning"
                    ? "rgba(239, 68, 68, 0.42)"
                    : surface.border
                }`,
                boxShadow: surface.highlight,
                display: "flex",
                flexDirection: "column",
                gap: 0.9,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.85 }}>
                {renderIcon(idx, item)}
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    color: "text.primary",
                    fontSize: "0.82rem",
                  }}
                >
                  {item.title}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  fontSize: "0.82rem",
                  lineHeight: 1.5,
                }}
              >
                {item.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
