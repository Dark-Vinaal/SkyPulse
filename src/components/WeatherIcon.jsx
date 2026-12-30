import React from "react";
import WbSunnyRoundedIcon from "@mui/icons-material/WbSunnyRounded";
import NightsStayRoundedIcon from "@mui/icons-material/NightsStayRounded";
import WbCloudyRoundedIcon from "@mui/icons-material/WbCloudyRounded";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";
import GrainRoundedIcon from "@mui/icons-material/GrainRounded";
import WaterDropRoundedIcon from "@mui/icons-material/WaterDropRounded";
import ThunderstormRoundedIcon from "@mui/icons-material/ThunderstormRounded";
import AcUnitRoundedIcon from "@mui/icons-material/AcUnitRounded";
import DehazeRoundedIcon from "@mui/icons-material/DehazeRounded";
export default function WeatherIcon({ icon, isDay = 1, sx = {} }) {
  const baseSx = { fontSize: 28, ...sx };
  switch (icon) {
    case "clear":
      return isDay ? (
        <WbSunnyRoundedIcon sx={{ ...baseSx, color: "#ffd54f" }} />
      ) : (
        <NightsStayRoundedIcon sx={{ ...baseSx, color: "#90caf9" }} />
      );
    case "partly_cloudy":
      return (
        <WbCloudyRoundedIcon
          sx={{ ...baseSx, color: isDay ? "#ffd54f" : "#90caf9" }}
        />
      );
    case "cloudy":
      return <CloudRoundedIcon sx={{ ...baseSx, color: "#b0bec5" }} />;
    case "fog":
      return <DehazeRoundedIcon sx={{ ...baseSx, color: "#90a4ae" }} />;
    case "drizzle":
      return <GrainRoundedIcon sx={{ ...baseSx, color: "#64b5f6" }} />;
    case "rain":
    case "heavy_rain":
      return <WaterDropRoundedIcon sx={{ ...baseSx, color: "#4fc3f7" }} />;
    case "sleet":
    case "snow":
      return <AcUnitRoundedIcon sx={{ ...baseSx, color: "#b3e5fc" }} />;
    case "thunder":
      return <ThunderstormRoundedIcon sx={{ ...baseSx, color: "#ffca28" }} />;
    default:
      return <CloudRoundedIcon sx={{ ...baseSx, color: "#b0bec5" }} />;
  }
}
