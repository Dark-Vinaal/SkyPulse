import React from "react";
import { Box, ButtonBase, Tooltip, Typography } from "@mui/material";
export default function InfinityUnitToggle({ unit, onToggle }) {
  const isC = unit === "C";
  return (
    <Tooltip
      title={`Active: °${unit} — Click to switch to °${isC ? "F" : "C"}`}
      arrow
    >
      <ButtonBase
        onClick={onToggle}
        aria-label="Toggle Celsius and Fahrenheit"
        aria-pressed={!isC}
        sx={{
          position: "relative",
          width: 82,
          height: 38,
          p: 0,
          borderRadius: "999px",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "flex-start",
          alignSelf: "center",
          flexShrink: 0,
          overflow: "visible",
          bgcolor: "transparent",
          transition: "transform 0.22s ease",
          "&:active": {
            transform: "scale(0.95)",
          },
          "&:focus-visible": {
            outline: "2px solid #64b5f6",
            outlineOffset: 3,
          },
        }}
      >
        <svg
          viewBox="0 0 100 46"
          width="82"
          height="38"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            display: "block",
            overflow: "visible",
            filter: "drop-shadow(0 4px 10px rgba(0, 0, 0, 0.42))",
          }}
        >
          <defs>
            <linearGradient id="trackDepth" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#12171c" />
              <stop offset="50%" stopColor="#181e24" />
              <stop offset="100%" stopColor="#1e262f" />
            </linearGradient>
            <linearGradient
              id="rimGlow"
              x1={isC ? "0%" : "100%"}
              y1="0%"
              x2={isC ? "100%" : "0%"}
              y2="0%"
            >
              <stop
                offset="0%"
                stopColor={
                  isC ? "rgba(255, 179, 0, 0.72)" : "rgba(0, 191, 165, 0.72)"
                }
              />
              <stop
                offset="52%"
                stopColor="rgba(255, 255, 255, 0.08)"
              />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.06)" />
            </linearGradient>
          </defs>
          <path
            d="M 24 2 C 36 2 43 7 50 7 C 57 7 64 2 76 2 C 88.5 2 98 11.4 98 23 C 98 34.6 88.5 44 76 44 C 64 44 57 39 50 39 C 43 39 36 44 24 44 C 11.5 44 2 34.6 2 23 C 2 11.4 11.5 2 24 2 Z"
            fill="url(#trackDepth)"
            stroke="url(#rimGlow)"
            strokeWidth="1.6"
            style={{ transition: "all 0.42s cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
        </svg>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: "14px",
            pointerEvents: "none",
          }}
        >
          <Typography
            component="span"
            sx={{
              fontWeight: 800,
              fontSize: "0.72rem",
              color: "rgba(255, 255, 255, 0.24)",
              opacity: isC ? 0 : 1,
              transition: "opacity 0.32s ease",
            }}
          >
            C
          </Typography>
          <Typography
            component="span"
            sx={{
              fontWeight: 800,
              fontSize: "0.72rem",
              color: "rgba(255, 255, 255, 0.24)",
              opacity: isC ? 1 : 0,
              transition: "opacity 0.32s ease",
            }}
          >
            F
          </Typography>
        </Box>
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            width: 30,
            height: 30,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            transform: isC ? "translateX(5px)" : "translateX(47px)",
            background: isC
              ? "linear-gradient(145deg, #FFD54F, #FF9800)"
              : "linear-gradient(145deg, #26C6DA, #00BFA5)",
            boxShadow: isC
              ? "0 3px 12px rgba(255, 167, 38, 0.52), inset 0 2px 3px rgba(255, 255, 255, 0.45)"
              : "0 3px 12px rgba(0, 191, 165, 0.52), inset 0 2px 3px rgba(255, 255, 255, 0.45)",
            transition: "all 0.42s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <Typography
            component="span"
            sx={{
              fontWeight: 800,
              fontSize: "0.82rem",
              lineHeight: 1,
              color: "#11161d",
              userSelect: "none",
            }}
          >
            {isC ? "C" : "F"}
          </Typography>
        </Box>
      </ButtonBase>
    </Tooltip>
  );
}
