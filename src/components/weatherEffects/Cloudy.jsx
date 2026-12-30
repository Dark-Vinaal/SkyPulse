import React, { useMemo } from "react";
export default function Cloudy({ isDay = 1 }) {
  const clouds = useMemo(
    () => [
      { id: "c1", top: "8%", width: 170, height: 48, duration: "26s", delay: "-6s", opacity: 0.7 },
      { id: "c2", top: "30%", width: 220, height: 58, duration: "36s", delay: "-18s", opacity: 0.55 },
      { id: "c3", top: "56%", width: 150, height: 42, duration: "30s", delay: "-11s", opacity: 0.45 },
      { id: "c4", top: "18%", width: 120, height: 34, duration: "42s", delay: "-28s", opacity: 0.4 },
    ],
    []
  );
  return (
    <>
      {isDay ? (
        <div
          className="wx-sunny-glow"
          style={{ opacity: 0.45, width: 220, height: 220 }}
          aria-hidden="true"
        />
      ) : (
        <div
          className="wx-moon-glow"
          style={{ opacity: 0.5 }}
          aria-hidden="true"
        />
      )}
      {clouds.map((c) => (
        <div
          key={c.id}
          className={`wx-cloud ${isDay ? "wx-cloud-day" : "wx-cloud-night"}`}
          style={{
            top: c.top,
            width: c.width,
            height: c.height,
            opacity: c.opacity,
            animationDuration: c.duration,
            animationDelay: c.delay,
          }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
