import React from "react";
import { Box, Typography, IconButton, Tooltip, useTheme } from "@mui/material";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const SOCIAL_LINKS = [
  {
    label: "Portfolio",
    href: "https://vinaalr.netlify.app/",
    icon: <LanguageRoundedIcon fontSize="small" />,
  },
  {
    label: "LinksHub",
    href: "https://darkxzz.netlify.app/",
    icon: <HubRoundedIcon fontSize="small" />,
  },
  {
    label: "GitHub",
    href: "https://github.com/Dark-Vinaal",
    icon: <GitHubIcon fontSize="small" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vinaal/",
    icon: <LinkedInIcon fontSize="small" />,
  },
];

export default function Footer() {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";

  return (
    <Box
      component="footer"
      sx={{
        mt: { xs: 1, sm: 2 },
        pt: { xs: 2.5, sm: 3 },
        pb: 1,
        borderTop: `1px solid ${
          isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.08)"
        }`,
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: "center",
        justifyContent: "space-between",
        gap: { xs: 1.5, sm: 2 },
        textAlign: { xs: "center", sm: "left" },
      }}
    >
      <Box>
        <Typography
          variant="body2"
          sx={{ fontWeight: 600, color: "text.primary", fontSize: "0.86rem" }}
        >
          SkyPulse{" "}
          <Box component="span" sx={{ color: "text.secondary", fontWeight: 500 }}>
            • Live weather data powered by Open-Meteo
          </Box>
        </Typography>
        <Typography
          variant="caption"
          sx={{ color: "text.secondary", display: "block", mt: 0.35 }}
        >
          © 2026 Vinaal R. All rights reserved.
        </Typography>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {SOCIAL_LINKS.map((item) => (
          <Tooltip key={item.label} title={item.label} arrow>
            <IconButton
              component="a"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              size="small"
              sx={{
                width: 38,
                height: 38,
                bgcolor: isLight
                  ? "rgba(255, 255, 255, 0.85)"
                  : "rgba(25, 31, 38, 0.85)",
                border: `1px solid ${
                  isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.08)"
                }`,
                color: "text.secondary",
                transition:
                  "transform 0.2s ease, color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
                "&:hover": {
                  color: theme.palette.primary.main,
                  borderColor: theme.palette.primary.main,
                  transform: "translateY(-2px)",
                  boxShadow: isLight
                    ? "0 4px 12px rgba(30, 136, 229, 0.18)"
                    : "0 4px 12px rgba(100, 181, 246, 0.2)",
                },
              }}
            >
              {item.icon}
            </IconButton>
          </Tooltip>
        ))}
      </Box>
    </Box>
  );
}
