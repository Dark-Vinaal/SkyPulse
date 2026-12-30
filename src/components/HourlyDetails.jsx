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
  const isLight = theme.palette.mode === "light";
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
      ? isLight
        ? "#1e88e5"
        : "#64b5f6"
      : tab === "wind"
      ? isLight
        ? "#f59e0b"
        : "#ffd54f"
      : isLight
      ? "#0284c7"
      : "#4fc3f7";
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
              bgcolor: isLight
                ? "rgba(15, 23, 42, 0.05)"
                : "rgba(255, 255, 255, 0.04)",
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
                  bgcolor: isLight ? "#ffffff" : "#2b323b",
                  color: "text.primary",
                  boxShadow: isLight
                    ? "0 2px 6px rgba(15,23,42,0.08)"
                    : "none",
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
                    bgcolor: isLight
                      ? "rgba(15, 23, 42, 0.07)"
                      : "rgba(255, 255, 255, 0.05)",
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
