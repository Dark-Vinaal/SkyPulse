import React, { useId } from "react";
import { Card, CardContent, Box, Typography, Chip, useTheme } from "@mui/material";
import WbTwilightRoundedIcon from "@mui/icons-material/WbTwilightRounded";
import NightsStayRoundedIcon from "@mui/icons-material/NightsStayRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { getMoonPhaseInfo } from "../services/astronomy";

function MoonTexture({ uid, isBlood = false }) {
  const baseFill = isBlood ? `url(#bloodBase-${uid})` : `url(#litBase-${uid})`;
  const mariaColor = isBlood ? "rgba(74, 16, 12, 0.52)" : "rgba(92, 106, 126, 0.44)";
  const mariaSoft = isBlood ? "rgba(98, 22, 14, 0.36)" : "rgba(116, 130, 150, 0.3)";
  const craterLight = isBlood ? "rgba(251, 146, 60, 0.16)" : "rgba(255, 255, 255, 0.24)";

  return (
    <g>
      <circle cx="40" cy="40" r="28" fill={baseFill} />
      <g filter={`url(#mariaBlur-${uid})`}>
        <ellipse cx="30" cy="31" rx="9" ry="7" fill={mariaColor} transform="rotate(-18 30 31)" />
        <ellipse cx="47" cy="28" rx="7.5" ry="6" fill={mariaColor} transform="rotate(14 47 28)" />
        <ellipse cx="52" cy="40" rx="6.5" ry="8" fill={mariaSoft} />
        <ellipse cx="26" cy="45" rx="8" ry="6" fill={mariaSoft} transform="rotate(20 26 45)" />
        <ellipse cx="42" cy="49" rx="9.5" ry="5.5" fill={mariaColor} transform="rotate(-8 42 49)" />
        <circle cx="36" cy="38" r="5" fill={mariaSoft} />
      </g>
      <g>
        <circle cx="32" cy="53" r="3" fill={mariaSoft} />
        <circle cx="31.3" cy="52.3" r="1.4" fill={craterLight} />
        <circle cx="46" cy="35" r="2.2" fill={mariaSoft} />
        <circle cx="45.4" cy="34.4" r="1" fill={craterLight} />
        <circle cx="24" cy="36" r="1.9" fill={mariaSoft} />
        <circle cx="53" cy="49" r="2.1" fill={mariaSoft} />
        <circle cx="39" cy="21" r="2.4" fill={mariaSoft} />
        <circle cx="38.4" cy="20.4" r="1" fill={craterLight} />
      </g>
    </g>
  );
}

function MoonGraphic({ phase, eclipse, isLight }) {
  const uid = useId().replace(/:/g, "");
  const r = 28;
  const cx = 40;
  const cy = 40;

  if (eclipse?.category === "solar") {
    return (
      <svg width="72" height="72" viewBox="0 0 80 80" aria-hidden="true">
        <defs>
          <radialGradient id={`corona-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="56%" stopColor="rgba(255, 248, 220, 0.96)" />
            <stop offset="68%" stopColor="rgba(253, 186, 116, 0.62)" />
            <stop offset="84%" stopColor="rgba(251, 146, 60, 0.18)" />
            <stop offset="100%" stopColor="rgba(251, 146, 60, 0)" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r="38" fill={`url(#corona-${uid})`} />
        <circle cx={cx} cy={cy} r="27" fill="rgba(255, 247, 214, 0.95)" />
        <circle cx={cx} cy={cy} r="24.5" fill="#090d16" />
        <circle cx="62" cy="31" r="3" fill="#fffdf5" opacity="0.92" />
      </svg>
    );
  }

  const isBlood = eclipse?.category === "lunar";
  const isNew = !isBlood && (phase < 0.035 || phase >= 0.965);
  const isFull = isBlood || (phase >= 0.465 && phase < 0.535);
  const isWaxing = phase <= 0.5;
  const rx = Math.max(0.25, Math.abs(Math.cos(phase * 2 * Math.PI)) * r);

  const litPath = isWaxing
    ? `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${
        phase < 0.25 ? 0 : 1
      } ${cx} ${cy - r} Z`
    : `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${
        phase < 0.75 ? 0 : 1
      } ${cx} ${cy - r} Z`;

  return (
    <svg width="72" height="72" viewBox="0 0 80 80" aria-hidden="true">
      <defs>
        <clipPath id={`moonClip-${uid}`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
        <filter id={`mariaBlur-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id={`termBlur-${uid}`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
        <radialGradient id={`litBase-${uid}`} cx="38%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#f8fbff" />
          <stop offset="56%" stopColor="#dde5ef" />
          <stop offset="86%" stopColor="#b8c6d8" />
          <stop offset="100%" stopColor="#94a6be" />
        </radialGradient>
        <radialGradient id={`bloodBase-${uid}`} cx="38%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#f59e6b" />
          <stop offset="48%" stopColor="#c2410c" />
          <stop offset="82%" stopColor="#7c2d12" />
          <stop offset="100%" stopColor="#451a03" />
        </radialGradient>
        <radialGradient id={`earthshine-${uid}`} cx="50%" cy="45%" r="65%">
          <stop
            offset="0%"
            stopColor={isLight ? "#60829e" : "#425f7a"}
          />
          <stop
            offset="75%"
            stopColor={isLight ? "#44637d" : "#273b52"}
          />
          <stop
            offset="100%"
            stopColor={isLight ? "#324d64" : "#18273a"}
          />
        </radialGradient>
        <radialGradient id={`limbShade-${uid}`} cx="50%" cy="50%" r="52%">
          <stop offset="72%" stopColor="rgba(15, 23, 42, 0)" />
          <stop offset="100%" stopColor="rgba(15, 23, 42, 0.36)" />
        </radialGradient>
        <radialGradient id={`outerHalo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop
            offset="68%"
            stopColor={
              isBlood
                ? "rgba(234, 88, 12, 0.42)"
                : "rgba(219, 234, 254, 0.32)"
            }
          />
          <stop offset="100%" stopColor="rgba(219, 234, 254, 0)" />
        </radialGradient>
        <mask id={`phaseMask-${uid}`}>
          <rect x="0" y="0" width="80" height="80" fill="black" />
          <g clipPath={`url(#moonClip-${uid})`} filter={`url(#termBlur-${uid})`}>
            {isFull ? (
              <circle cx={cx} cy={cy} r={r} fill="white" />
            ) : isNew ? null : (
              <path d={litPath} fill="white" />
            )}
          </g>
        </mask>
      </defs>

      {(isFull || isBlood || (!isNew && phase > 0.15 && phase < 0.85)) && (
        <circle cx={cx} cy={cy} r="38" fill={`url(#outerHalo-${uid})`} />
      )}

      <g clipPath={`url(#moonClip-${uid})`}>
        <circle cx={cx} cy={cy} r={r} fill={`url(#earthshine-${uid})`} />
        <g opacity={isNew ? 0.22 : 0.2}>
          <MoonTexture uid={uid} isBlood={false} />
        </g>

        {!isNew && (
          <g mask={`url(#phaseMask-${uid})`}>
            <MoonTexture uid={uid} isBlood={isBlood} />
          </g>
        )}

        <circle cx={cx} cy={cy} r={r} fill={`url(#limbShade-${uid})`} />
      </g>

      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={
          isBlood
            ? "rgba(251, 146, 60, 0.45)"
            : isNew
            ? "rgba(186, 230, 253, 0.26)"
            : "rgba(241, 245, 249, 0.34)"
        }
        strokeWidth="0.9"
      />
    </svg>
  );
}

export default function MoonPhaseCard({ currentTime, today }) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  const moon = getMoonPhaseInfo(currentTime, today?.sunrise, today?.sunset);
  const eclipse = moon.eclipse;

  return (
    <Card
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2, sm: 2.5 },
          display: "flex",
          alignItems: "center",
          gap: { xs: 2, sm: 2.5 },
        }}
      >
        <Box sx={{ flexShrink: 0, display: "grid", placeItems: "center" }}>
          <MoonGraphic phase={moon.phase} eclipse={eclipse} isLight={isLight} />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 1,
              mb: eclipse ? 0.65 : 1,
              flexWrap: "wrap",
            }}
          >
            <Typography variant="h6" sx={{ color: "text.primary", fontSize: "1rem" }}>
              {moon.name}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {moon.illumination}% illuminated
            </Typography>
          </Box>

          {eclipse && (
            <Chip
              icon={<AutoAwesomeRoundedIcon sx={{ fontSize: 15 }} />}
              label={`${
                eclipse.category === "solar" ? "Solar" : "Lunar"
              } Eclipse today · ${eclipse.type}`}
              size="small"
              sx={{
                mb: 1,
                height: 24,
                fontSize: "0.72rem",
                fontWeight: 600,
                bgcolor:
                  eclipse.category === "lunar"
                    ? "rgba(234, 88, 12, 0.2)"
                    : "rgba(250, 204, 21, 0.2)",
                color:
                  eclipse.category === "lunar"
                    ? isLight
                      ? "#9a3412"
                      : "#fdba74"
                    : isLight
                    ? "#854d0e"
                    : "#fde047",
                border: `1px solid ${
                  eclipse.category === "lunar"
                    ? "rgba(234, 88, 12, 0.4)"
                    : "rgba(250, 204, 21, 0.42)"
                }`,
              }}
            />
          )}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1.5,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <WbTwilightRoundedIcon
                sx={{ fontSize: 18, color: theme.palette.primary.main }}
              />
              <Box>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", display: "block", lineHeight: 1.1 }}
                >
                  Moonrise
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 700, color: "text.primary", fontSize: "0.86rem" }}
                >
                  {moon.moonrise}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <NightsStayRoundedIcon
                sx={{ fontSize: 18, color: theme.palette.secondary.main }}
              />
              <Box>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", display: "block", lineHeight: 1.1 }}
                >
                  Moonset
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 700, color: "text.primary", fontSize: "0.86rem" }}
                >
                  {moon.moonset}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
