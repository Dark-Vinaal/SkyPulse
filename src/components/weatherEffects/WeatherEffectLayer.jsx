import React from "react";
import "./weatherEffects.css";
import Sunny from "./Sunny";
import Morning from "./Morning";
import ClearNight from "./ClearNight";
import Cloudy from "./Cloudy";
import Misty from "./Misty";
import Raining from "./Raining";
import Snowy from "./Snowy";
import Thunderstorm from "./Thunderstorm";
import GroundAccumulation from "./GroundAccumulation";

function WeatherEffectLayer({ climate }) {
  const scene = climate?.scene || "sunny";
  const isDayFlag = climate?.isDay ? 1 : 0;
  const fx = climate?.fx || {};

  const renderScene = () => {
    switch (scene) {
      case "morning":
        return <Morning />;
      case "sunny":
        return <Sunny rayOpacity={fx.rayOpacity ?? 0.36} />;
      case "night":
        return <ClearNight />;
      case "cloud":
        return <Cloudy isDay={isDayFlag} />;
      case "mist":
        return <Misty isDay={isDayFlag} />;
      case "drizzle":
        return (
          <Raining
            intensity="light"
            angle={fx.angle ?? 11}
            dropCount={fx.dropCount ?? 54}
          />
        );
      case "rain":
        return (
          <Raining
            intensity={fx.intensity ?? "normal"}
            angle={fx.angle ?? 13}
            dropCount={fx.dropCount ?? 95}
          />
        );
      case "snow":
        return (
          <Snowy
            isDay={isDayFlag}
            flakeCount={fx.flakeCount ?? 72}
          />
        );
      case "storm":
        return <Thunderstorm />;
      default:
        return isDayFlag ? <Sunny /> : <ClearNight />;
    }
  };

  return (
    <>
      <div className="wx-viewport-root" aria-hidden="true">
        <div
          className="wx-sky-backdrop"
          style={{ background: climate?.skyGradient }}
        />
        {renderScene()}
      </div>
      <GroundAccumulation
        type={climate?.ground || "none"}
        intensity={climate?.groundIntensity ?? 0.85}
        isDay={isDayFlag}
      />
    </>
  );
}

export default React.memo(WeatherEffectLayer);
