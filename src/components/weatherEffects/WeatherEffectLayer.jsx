import React from "react";
import "./weatherEffects.css";
import Sunny from "./Sunny";
import ClearNight from "./ClearNight";
import Cloudy from "./Cloudy";
import Misty from "./Misty";
import Raining from "./Raining";
import Snowy from "./Snowy";
import Thunderstorm from "./Thunderstorm";
function WeatherEffectLayer({ weatherCode = 0, isDay = 1 }) {
  const renderEffect = () => {
    if (weatherCode === 0) {
      return isDay ? <Sunny /> : <ClearNight />;
    }
    if (weatherCode === 1 || weatherCode === 2 || weatherCode === 3) {
      return <Cloudy isDay={isDay} />;
    }
    if (weatherCode === 45 || weatherCode === 48) {
      return <Misty isDay={isDay} />;
    }
    if ([51, 53, 55, 56, 57].includes(weatherCode)) {
      return <Raining intensity="light" isDay={isDay} />;
    }
    if ([65, 67, 82].includes(weatherCode)) {
      return <Raining intensity="heavy" isDay={isDay} />;
    }
    if ([61, 63, 66, 80, 81].includes(weatherCode)) {
      return <Raining intensity="normal" isDay={isDay} />;
    }
    if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
      return <Snowy isDay={isDay} />;
    }
    if ([95, 96, 99].includes(weatherCode)) {
      return <Thunderstorm isDay={isDay} />;
    }
    return isDay ? <Cloudy isDay={1} /> : <ClearNight />;
  };
  return (
    <div className="wx-effect-root" aria-hidden="true">
      {renderEffect()}
    </div>
  );
}
export default React.memo(WeatherEffectLayer);
