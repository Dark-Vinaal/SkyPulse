import React, { useMemo } from "react";
function seededDrops(count, seedOffset = 0) {
  const drops = [];
  for (let i = 0; i < count; i += 1) {
    const r1 = Math.sin((i + 1 + seedOffset) * 12.9898) * 43758.5453;
    const r2 = Math.sin((i + 1 + seedOffset) * 78.233) * 43758.5453;
    const r3 = Math.sin((i + 1 + seedOffset) * 39.425) * 43758.5453;
    const rand1 = r1 - Math.floor(r1);
    const rand2 = r2 - Math.floor(r2);
    const rand3 = r3 - Math.floor(r3);
    drops.push({
      id: `${seedOffset}-${i}`,
      left: `${(i / count) * 100 + rand1 * 3}%`,
      delay: `${rand2 * 1.4}s`,
      duration: `${0.55 + rand3 * 0.35}s`,
    });
  }
  return drops;
}
export default function Raining({ intensity = "normal", isDay = 1 }) {
  const { frontDrops, backDrops } = useMemo(() => {
    const count =
      intensity === "light" ? 16 : intensity === "heavy" ? 38 : 26;
    return {
      frontDrops: seededDrops(count, 10),
      backDrops: seededDrops(Math.max(10, Math.round(count * 0.7)), 100),
    };
  }, [intensity]);
  const themeClass = isDay ? "wx-rain-day" : "wx-rain-night";
  return (
    <div className={`wx-rain ${themeClass}`} aria-hidden="true">
      <div className="wx-rain-layer wx-rain-back">
        {backDrops.map((d) => (
          <div
            key={d.id}
            className="wx-rain-drop"
            style={{
              left: d.left,
              animationDelay: d.delay,
              animationDuration: d.duration,
            }}
          >
            <div
              className="wx-rain-stem"
              style={{
                animationDelay: d.delay,
                animationDuration: d.duration,
              }}
            />
            <div
              className="wx-rain-splat"
              style={{
                animationDelay: d.delay,
                animationDuration: d.duration,
              }}
            />
          </div>
        ))}
      </div>
      <div className="wx-rain-layer">
        {frontDrops.map((d) => (
          <div
            key={d.id}
            className="wx-rain-drop"
            style={{
              left: d.left,
              animationDelay: d.delay,
              animationDuration: d.duration,
            }}
          >
            <div
              className="wx-rain-stem"
              style={{
                animationDelay: d.delay,
                animationDuration: d.duration,
              }}
            />
            <div
              className="wx-rain-splat"
              style={{
                animationDelay: d.delay,
                animationDuration: d.duration,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
