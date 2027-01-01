import React, { useState } from "react";
import {
  Card,
  CardContent,
  Box,
  Typography,
  ToggleButtonGroup,
  ToggleButton,
  useTheme,
} from "@mui/material";

export default function HourlyDetails({ hourly }) {
  const theme = useTheme();
  const surface = theme.climate.surface;
  const [tab, setTab] = useState("precipitation");

  if (!hourly || !hourly.time) return null;
  const now = new Date();
  const currentIdx = hourly.time.findIndex((t) => new Date(t) >= now);
  const startIdx = currentIdx > 0 ? currentIdx : 0;
  const slice = hourly.time.slice(startIdx, startIdx + 8);

  const getMetricValue = (idx) => {
    const dataIdx = startIdx + idx;
    if (tab === "precipitation") {
      return hourly.precipitation_probability?.[dataIdx] ?? 0;
    }
    if (tab === "wind") {
      return Math.round(hourly.wind_speed_10m?.[dataIdx] ?? 0);
    }
    return Math.round(hourly.relative_humidity_2m?.[dataIdx] ?? 0);
  };

  const values = slice.map((_, idx) => getMetricValue(idx));
  const maxVal = Math.max(tab === "wind" ? 40 : 100, ...values);
  const unitLabel = tab === "wind" ? "km/h" : "%";
  const barColor =
    tab === "precipitation"
      ? theme.palette.primary.main
      : tab === "wind"
      ? theme.palette.secondary.main
      : theme.climate.humidityAccent;

  return (
    <Card>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1.25,
            mb: 2,
          }}
        >
          <Typography variant="h6" sx={{ color: "text.primary" }}>
            Hourly details
          </Typography>
          <ToggleButtonGroup
            value={tab}
            exclusive
            onChange={(_, next) => {
              if (next) setTab(next);
            }}
            size="small"
            aria-label="Hourly detail metric"
            sx={{
              bgcolor: surface.trackBg,
              border: `1px solid ${surface.border}`,
              borderRadius: "999px",
              p: 0.35,
              "& .MuiToggleButton-root": {
                border: "none",
                borderRadius: "999px !important",
                textTransform: "none",
                fontWeight: 600,
                fontSize: { xs: "0.72rem", sm: "0.78rem" },
                px: { xs: 1.1, sm: 1.5 },
                py: 0.45,
                color: "text.secondary",
                "&.Mui-selected": {
                  bgcolor: surface.activeBg,
                  color: "text.primary",
                  boxShadow: surface.highlight,
                },
              },
            }}
          >
            <ToggleButton value="precipitation">Precipitation</ToggleButton>
            <ToggleButton value="wind">Wind</ToggleButton>
            <ToggleButton value="humidity">Humidity</ToggleButton>
          </ToggleButtonGroup>
        </Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: `repeat(${slice.length}, minmax(0, 1fr))`,
            gap: { xs: 0.75, sm: 1.25 },
            alignItems: "end",
            height: 130,
            pt: 2,
          }}
        >
          {slice.map((timeStr, idx) => {
            const val = values[idx];
            const heightPct = Math.max(8, Math.round((val / maxVal) * 100));
            const label = new Date(timeStr).toLocaleTimeString([], {
              hour: "numeric",
            });
            return (
              <Box
                key={timeStr}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  height: "100%",
                  justifyContent: "flex-end",
                  gap: 0.75,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.primary",
                    fontWeight: 600,
                    fontSize: { xs: "0.66rem", sm: "0.72rem" },
                    whiteSpace: "nowrap",
                  }}
                >
                  {val}
                  {unitLabel === "%" ? "%" : ""}
                </Typography>
                <Box
                  sx={{
                    width: "100%",
                    maxWidth: 26,
                    height: 68,
                    bgcolor: surface.barTrack,
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "flex-end",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      height: `${heightPct}%`,
                      bgcolor: barColor,
                      borderRadius: "999px",
                      transition: "height 0.35s ease",
                    }}
                  />
                </Box>
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    fontSize: { xs: "0.66rem", sm: "0.72rem" },
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
