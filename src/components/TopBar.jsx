import React, { useMemo, useState } from "react";
import {
  Box,
  Paper,
  InputBase,
  IconButton,
  Chip,
  Alert,
  Typography,
  Tooltip,
  useTheme,
} from "@mui/material";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import MyLocationRoundedIcon from "@mui/icons-material/MyLocationRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import skyPulseLogo from "../public/assets/SkyPulse-logo.png";
import LogoLoop from "./LogoLoop";

const MOVING_CITIES = [
  { label: "Trichy", query: "Tiruchirappalli" },
  { label: "Chennai", query: "Chennai" },
  { label: "Coimbatore", query: "Coimbatore" },
  { label: "Bangalore", query: "Bangalore" },
  { label: "Hyderabad", query: "Hyderabad" },
  { label: "Delhi", query: "Delhi" },
  { label: "Mumbai", query: "Mumbai" },
  { label: "Kolkata", query: "Kolkata" },
  { label: "London", query: "London" },
  { label: "New York", query: "New York" },
  { label: "Washington", query: "Washington" },
  { label: "Paris", query: "Paris" },
  { label: "Singapore", query: "Singapore" },
  { label: "Malaysia Kuala Lumpur", query: "Kuala Lumpur" },
  { label: "UAE Dubai", query: "Dubai" },
  { label: "Saudi", query: "Riyadh" },
  { label: "Qatar", query: "Doha" },
  { label: "Tokyo", query: "Tokyo" },
  { label: "Beijing", query: "Beijing" },
  { label: "Shanghai", query: "Shanghai" },
  { label: "Sydney Australia", query: "Sydney" },
  { label: "Moscow", query: "Moscow" },
  { label: "St Petersburg", query: "Saint Petersburg" },
  { label: "Kenya", query: "Nairobi" },
  { label: "South Africa", query: "Johannesburg" },
];

const BRAND_LETTERS = [
  { char: "S", group: "sky", opacity: 1 },
  { char: "k", group: "sky", opacity: 0.68 },
  { char: "y", group: "sky", opacity: 0.38 },
  { char: "P", group: "pulse", opacity: 1 },
  { char: "u", group: "pulse", opacity: 0.82 },
  { char: "l", group: "pulse", opacity: 0.64 },
  { char: "s", group: "pulse", opacity: 0.48 },
  { char: "e", group: "pulse", opacity: 0.32 },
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

  const skyColor = isLight ? "#2563EB" : "#3B82F6";
  const pulseColor = isLight ? "#F59E0B" : "#FBBF24";

  const cityLogos = useMemo(
    () =>
      MOVING_CITIES.map((city) => ({
        title: city.label,
        query: city.query,
        node: (
          <Chip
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
              fontSize: "0.78rem",
              height: 28,
              "&:hover": {
                bgcolor: isLight ? "#e2ecf7" : "#2b323b",
                borderColor: theme.palette.primary.main,
                color: "text.primary",
              },
            }}
          />
        ),
      })),
    [loading, isLight, theme.palette.primary.main, onQuickCity]
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
      {/* Floating Oval / Pill Navbar Container */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: { xs: "28px", md: "999px" },
          px: { xs: 2, md: 3 },
          py: 1.25,
          bgcolor: isLight
            ? "rgba(255, 255, 255, 0.92)"
            : "rgba(25, 31, 38, 0.92)",
          backdropFilter: "blur(14px)",
          border: `1px solid ${
            isLight ? "rgba(15, 23, 42, 0.06)" : "rgba(255, 255, 255, 0.08)"
          }`,
          boxShadow: isLight
            ? "0 8px 30px rgba(15, 23, 42, 0.08)"
            : "0 8px 30px rgba(0, 0, 0, 0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: { xs: "wrap", md: "nowrap" },
          gap: { xs: 1.25, md: 2 },
          transition:
            "background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexShrink: 0,
            order: 1,
          }}
        >
          <Box
            component="img"
            src={skyPulseLogo}
            alt="SkyPulse logo"
            sx={{
              height: { xs: 28, md: 34 },
              width: "auto",
              objectFit: "contain",
              flexShrink: 0,
              display: "block",
            }}
          />
          <Typography
            component="span"
            sx={{
              fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: { xs: "1.25rem", md: "1.45rem" },
              letterSpacing: "-0.03em",
              lineHeight: 1,
              userSelect: "none",
              whiteSpace: "nowrap",
            }}
          >
            {BRAND_LETTERS.map((item, idx) => (
              <Box
                key={idx}
                component="span"
                sx={{
                  color: item.group === "sky" ? skyColor : pulseColor,
                  opacity: item.opacity,
                }}
              >
                {item.char}
              </Box>
            ))}
          </Typography>
        </Box>

        {/* Center: Compact Search Bar */}
        <Paper
          component="form"
          onSubmit={onSubmit}
          elevation={0}
          sx={{
            order: { xs: 3, md: 2 },
            flex: { xs: "1 1 100%", md: "0 1 400px" },
            maxWidth: { xs: "100%", md: "360px", lg: "420px" },
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            bgcolor: isLight ? "#f1f5fb" : "#242c36",
            border: `1px solid ${
              isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.08)"
            }`,
            borderRadius: "999px",
            px: { xs: 1.5, sm: 1.75 },
            py: 0.4,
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
            sx={{ color: theme.palette.primary.main, fontSize: 20 }}
          />
          <InputBase
            value={cityInput}
            onChange={(e) => onCityInputChange(e.target.value)}
            placeholder="Search city or location..."
            inputProps={{ "aria-label": "Search city" }}
            sx={{
              flex: 1,
              color: "text.primary",
              fontSize: { xs: "0.9rem", sm: "0.94rem" },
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
        </Paper>

        {/* Right: Theme Toggle + Spinning Refresh */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexShrink: 0,
            order: { xs: 2, md: 3 },
          }}
        >
          <Tooltip
            title={
              isDayMode
                ? "Day theme active — Switch to Night mode"
                : "Night theme active — Switch to Day mode"
            }
            arrow
          >
            <IconButton
              onClick={onToggleTheme}
              aria-label="Toggle day and night theme"
              sx={{
                width: 40,
                height: 40,
                bgcolor: isLight
                  ? "rgba(241, 245, 251, 0.9)"
                  : "rgba(36, 44, 54, 0.9)",
                border: `1px solid ${
                  isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.1)"
                }`,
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
                  width: 40,
                  height: 40,
                  bgcolor: isLight
                    ? "rgba(241, 245, 251, 0.9)"
                    : "rgba(36, 44, 54, 0.9)",
                  border: `1px solid ${
                    isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.1)"
                  }`,
                  color: "text.primary",
                  transition:
                    "transform 0.22s ease, background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease",
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    transform: "translateY(-1px)",
                    boxShadow: isLight
                      ? "0 4px 12px rgba(30, 136, 229, 0.16)"
                      : "0 4px 12px rgba(0, 0, 0, 0.35)",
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
      </Paper>

      {/* Slim Status + Moving Cities Loop */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: 0.5,
          minWidth: 0,
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontSize: "0.82rem",
            color: "text.secondary",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {lastUpdated || "Fetching live climate data..."}
        </Typography>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <LogoLoop
            logos={cityLogos}
            speed={50}
            direction="left"
            gap={10}
            pauseOnHover
            fadeOut
            fadeOutWidth={0.08}
            draggable
            ariaLabel="Popular cities"
          />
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
