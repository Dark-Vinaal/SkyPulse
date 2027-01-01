import React, { useMemo } from "react";

export default function Misty({ isDay = 1 }) {
  const bands = useMemo(
    () => [
      { id: "m1", bottom: "-6%", height: "28vh", duration: "18s", delay: "0s", opacity: 0.86 },
      { id: "m2", bottom: "16%", height: "24vh", duration: "24s", delay: "-8s", opacity: 0.72 },
      { id: "m3", bottom: "38%", height: "22vh", duration: "21s", delay: "-14s", opacity: 0.58 },
      { id: "m4", bottom: "58%", height: "20vh", duration: "28s", delay: "-5s", opacity: 0.46 },
      { id: "m5", bottom: "76%", height: "18vh", duration: "26s", delay: "-18s", opacity: 0.36 },
    ],
    []
  );

  return (
    <div className="wx-scene-wrap" aria-hidden="true">
      {bands.map((b) => (
        <div
          key={b.id}
          className={`wx-mist-band ${isDay ? "wx-mist-day" : "wx-mist-night"}`}
          style={{
            bottom: b.bottom,
            height: b.height,
            opacity: isDay ? b.opacity : b.opacity * 0.82,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        />
      ))}
    </div>
  );
}
