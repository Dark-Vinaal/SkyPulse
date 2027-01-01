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
import BlurOnRoundedIcon from "@mui/icons-material/BlurOnRounded";
import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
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
  cardMode,
  onToggleCardMode,
}) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  const surface = theme.climate.surface;
  const isGlass = cardMode === "glass";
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
              background: surface.chipBg,
              backgroundColor: "transparent",
              backdropFilter: surface.backdrop,
              WebkitBackdropFilter: surface.backdrop,
              color: "text.secondary",
              border: `1px solid ${surface.border}`,
              fontSize: "0.78rem",
              height: 28,
              transition:
                "background 0.25s ease, border-color 0.25s ease, color 0.25s ease",
              "&:hover": {
                background: surface.chipHover,
                borderColor: theme.palette.primary.main,
                color: "text.primary",
              },
            }}
          />
        ),
      })),
    [loading, surface, theme.palette.primary.main, onQuickCity]
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
      <Paper
        elevation={0}
        sx={{
          borderRadius: { xs: "28px", md: "999px" },
          px: { xs: 2, md: 3 },
          py: 1.25,
          background: surface.navBg,
          backgroundColor: "transparent",
          backdropFilter: surface.backdrop,
          WebkitBackdropFilter: surface.backdrop,
          border: `1px solid ${surface.border}`,
          boxShadow: `${surface.shadow}, ${surface.highlight}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: { xs: "wrap", md: "nowrap" },
          gap: { xs: 1.25, md: 2 },
          transition:
            "background 0.45s ease, border-color 0.35s ease, box-shadow 0.35s ease",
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
            background: surface.searchBg,
            backgroundColor: "transparent",
            border: `1px solid ${surface.border}`,
            borderRadius: "999px",
            px: { xs: 1.5, sm: 1.75 },
            py: 0.4,
            transition:
              "background 0.4s ease, border-color 0.2s ease, box-shadow 0.2s ease",
            "&:focus-within": {
              borderColor: theme.palette.primary.main,
              boxShadow: isLight
                ? "0 0 0 3px rgba(30, 136, 229, 0.16)"
                : "0 0 0 3px rgba(100, 181, 246, 0.2)",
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
                      ? "rgba(15,23,42,0.08)"
                      : "rgba(255,255,255,0.12)",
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
                  color: isLight ? "#ffffff" : "#0b1420",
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
              isGlass ? "Switch to Colored cards" : "Switch to Glass cards"
            }
            arrow
          >
            <IconButton
              onClick={onToggleCardMode}
              aria-label={
                isGlass ? "Switch to Colored cards" : "Switch to Glass cards"
              }
              aria-pressed={!isGlass}
              sx={{
                width: 40,
                height: 40,
                background: surface.controlBg,
                border: `1px solid ${surface.border}`,
                color: isGlass
                  ? theme.palette.primary.main
                  : theme.palette.secondary.main,
                transition:
                  "transform 0.22s ease, background 0.3s ease, border-color 0.22s ease, color 0.22s ease",
                "&:hover": {
                  borderColor: theme.palette.primary.main,
                  transform: "translateY(-1px)",
                },
              }}
            >
              {isGlass ? (
                <BlurOnRoundedIcon fontSize="small" />
              ) : (
                <PaletteRoundedIcon fontSize="small" />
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
                  background: surface.controlBg,
                  border: `1px solid ${surface.border}`,
                  color: "text.primary",
                  transition:
                    "transform 0.22s ease, background 0.3s ease, border-color 0.22s ease, box-shadow 0.22s ease",
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    transform: "translateY(-1px)",
                    boxShadow: isLight
                      ? "0 4px 12px rgba(30, 136, 229, 0.18)"
                      : "0 4px 12px rgba(0, 0, 0, 0.35)",
                  },
                  "&.Mui-disabled": {
                    color: "text.secondary",
                    borderColor: surface.border,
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
            fontWeight: 500,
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
            bgcolor: isLight
              ? "rgba(254, 242, 242, 0.86)"
              : "rgba(127, 29, 29, 0.42)",
            backdropFilter: "blur(14px)",
            color: isLight ? "#991b1b" : "#fecaca",
            border: "1px solid rgba(239, 68, 68, 0.4)",
          }}
        >
          {error}
        </Alert>
      )}
    </Box>
  );
}
