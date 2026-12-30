import React, { useState } from "react";
import {
  Box,
  Paper,
  InputBase,
  IconButton,
  Chip,
  Alert,
  Typography,
  Avatar,
  Tooltip,
  useTheme,
} from "@mui/material";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import MyLocationRoundedIcon from "@mui/icons-material/MyLocationRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import AirRoundedIcon from "@mui/icons-material/AirRounded";
const QUICK_CITIES = [
  { label: "Trichy", query: "Tiruchirappalli" },
  { label: "Chennai", query: "Chennai" },
  { label: "Bengaluru", query: "Bengaluru" },
  { label: "London", query: "London" },
];
export default function TopBar({
  cityInput,
  onCityInputChange,
  onSubmit,
  onGeolocate,
  onQuickCity,
  onRefresh,
  loading,
  lastUpdated,
  error,
  isDayMode,
  onToggleTheme,
}) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  const [spinTick, setSpinTick] = useState(0);
  const handleRefreshClick = () => {
    setSpinTick((n) => n + 1);
    onRefresh();
  };
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.25,
          flexWrap: "wrap",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            pr: { xs: 0, sm: 0.5 },
            mr: { xs: "auto", sm: 0 },
          }}
        >
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: "12px",
              display: "grid",
              placeItems: "center",
              bgcolor: isLight
                ? "rgba(30, 136, 229, 0.12)"
                : "rgba(100, 181, 246, 0.14)",
              color: theme.palette.primary.main,
              border: `1px solid ${
                isLight ? "rgba(30, 136, 229, 0.2)" : "rgba(100, 181, 246, 0.22)"
              }`,
            }}
          >
            <AirRoundedIcon sx={{ fontSize: 20 }} />
          </Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "1rem", sm: "1.1rem" },
              letterSpacing: "-0.02em",
              color: "text.primary",
              whiteSpace: "nowrap",
            }}
          >
            SkyPulse
          </Typography>
        </Box>

        <Paper
          component="form"
          onSubmit={onSubmit}
          elevation={0}
          sx={{
            flex: 1,
            minWidth: { xs: "100%", sm: 280 },
            display: "flex",
            alignItems: "center",
            gap: 1,
            bgcolor: isLight ? "#ffffff" : "#2b323b",
            border: `1px solid ${
              isLight ? "rgba(15, 23, 42, 0.1)" : "rgba(255, 255, 255, 0.08)"
            }`,
            borderRadius: "999px",
            px: { xs: 1.5, sm: 2 },
            py: 0.5,
            transition:
              "background-color 0.35s ease, border-color 0.2s ease, box-shadow 0.2s ease",
            "&:focus-within": {
              borderColor: theme.palette.primary.main,
              boxShadow: isLight
                ? "0 0 0 3px rgba(30, 136, 229, 0.14)"
                : "0 0 0 3px rgba(100, 181, 246, 0.16)",
            },
          }}
        >
          <LocationOnRoundedIcon
            sx={{ color: theme.palette.primary.main, fontSize: 22 }}
          />
          <InputBase
            value={cityInput}
            onChange={(e) => onCityInputChange(e.target.value)}
            placeholder="Search city or location..."
            inputProps={{ "aria-label": "Search city" }}
            sx={{
              flex: 1,
              color: "text.primary",
              fontSize: { xs: "0.92rem", sm: "0.96rem" },
              fontWeight: 500,
              "& input::placeholder": {
                color: "text.secondary",
                opacity: 1,
              },
            }}
          />
          <Tooltip title="Use my location">
            <span>
              <IconButton
                type="button"
                onClick={onGeolocate}
                disabled={loading}
                aria-label="Use my location"
                size="small"
                sx={{
                  color: "text.secondary",
                  "&:hover": {
                    color: "text.primary",
                    bgcolor: isLight
                      ? "rgba(15,23,42,0.06)"
                      : "rgba(255,255,255,0.08)",
                  },
                }}
              >
                <MyLocationRoundedIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="Search">
            <span>
              <IconButton
                type="submit"
                disabled={loading}
                aria-label="Search"
                size="small"
                sx={{
                  bgcolor: theme.palette.primary.main,
                  color: isLight ? "#ffffff" : "#0f172a",
                  "&:hover": { bgcolor: theme.palette.primary.light },
                  "&.Mui-disabled": {
                    bgcolor: isLight
                      ? "rgba(30, 136, 229, 0.3)"
                      : "rgba(100, 181, 246, 0.3)",
                    color: "rgba(15, 23, 42, 0.5)",
                  },
                }}
              >
                <SearchRoundedIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Avatar
            sx={{
              width: 30,
              height: 30,
              bgcolor: isLight ? "#eaf1f8" : "#191f26",
              color: isLight ? "#f59e0b" : "#ffd54f",
              fontSize: "0.75rem",
              fontWeight: 700,
              border: `1px solid ${
                isLight ? "rgba(15,23,42,0.08)" : "rgba(255,255,255,0.1)"
              }`,
              display: { xs: "none", sm: "flex" },
            }}
          >
            W
          </Avatar>
        </Paper>
        <Tooltip
          title={
            isDayMode
              ? "Day theme active — Switch to Night mode"
              : "Night theme active — Switch to Day mode"
          }
        >
          <IconButton
            onClick={onToggleTheme}
            aria-label="Toggle day and night theme"
            sx={{
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              color: isDayMode ? "#f59e0b" : "#90caf9",
              "&:hover": {
                borderColor: theme.palette.primary.main,
              },
            }}
          >
            {isDayMode ? (
              <LightModeRoundedIcon fontSize="small" />
            ) : (
              <DarkModeRoundedIcon fontSize="small" />
            )}
          </IconButton>
        </Tooltip>
        <Tooltip title="Refresh weather" arrow>
          <span>
            <IconButton
              onClick={handleRefreshClick}
              disabled={loading}
              aria-label="Refresh weather"
              sx={{
                width: 42,
                height: 42,
                bgcolor: isLight
                  ? "rgba(255, 255, 255, 0.82)"
                  : "rgba(25, 31, 38, 0.82)",
                backdropFilter: "blur(10px)",
                border: `1px solid ${
                  isLight ? "rgba(15, 23, 42, 0.1)" : "rgba(255, 255, 255, 0.1)"
                }`,
                color: "text.primary",
                boxShadow: isLight
                  ? "0 4px 12px rgba(15, 23, 42, 0.06)"
                  : "0 4px 12px rgba(0, 0, 0, 0.25)",
                transition:
                  "transform 0.22s ease, background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease",
                "&:hover": {
                  borderColor: theme.palette.primary.main,
                  bgcolor: isLight
                    ? "rgba(255, 255, 255, 0.98)"
                    : "rgba(43, 50, 59, 0.92)",
                  transform: "translateY(-1px)",
                  boxShadow: isLight
                    ? "0 6px 16px rgba(30, 136, 229, 0.16)"
                    : "0 6px 16px rgba(0, 0, 0, 0.35)",
                },
                "&.Mui-disabled": {
                  color: "text.secondary",
                  borderColor: isLight
                    ? "rgba(15, 23, 42, 0.08)"
                    : "rgba(255, 255, 255, 0.06)",
                },
                "@keyframes refreshSpin": {
                  "0%": { transform: "rotate(0deg)" },
                  "100%": { transform: "rotate(360deg)" },
                },
              }}
            >
              <RefreshRoundedIcon
                key={loading ? "loading" : spinTick}
                fontSize="small"
                sx={{
                  animation: loading
                    ? "refreshSpin 0.85s linear infinite"
                    : spinTick > 0
                    ? "refreshSpin 0.6s cubic-bezier(0.22, 1, 0.36, 1) 1"
                    : "none",
                }}
              />
            </IconButton>
          </span>
        </Tooltip>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1,
          px: 0.5,
        }}
      >
        <Typography variant="body2" sx={{ fontSize: "0.82rem", color: "text.secondary" }}>
          {lastUpdated || "Fetching live climate data..."}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, flexWrap: "wrap" }}>
          {QUICK_CITIES.map((city) => (
            <Chip
              key={city.query}
              label={city.label}
              size="small"
              clickable
              disabled={loading}
              onClick={() => onQuickCity(city.query)}
              sx={{
                bgcolor: "background.paper",
                color: "text.secondary",
                border: "1px solid",
                borderColor: "divider",
                "&:hover": {
                  bgcolor: isLight ? "#e2ecf7" : "#2b323b",
                  borderColor: theme.palette.primary.main,
                  color: "text.primary",
                },
              }}
            />
          ))}
        </Box>
      </Box>
      {error && (
        <Alert
          severity="error"
          variant={isLight ? "standard" : "filled"}
          sx={{
            borderRadius: 3,
            bgcolor: isLight ? undefined : "rgba(239, 68, 68, 0.16)",
            color: isLight ? undefined : "#fecaca",
            border: "1px solid rgba(239, 68, 68, 0.35)",
          }}
        >
          {error}
        </Alert>
      )}
    </Box>
  );
}
