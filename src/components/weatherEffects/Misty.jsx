import React, { useMemo } from "react";
export default function Misty({ isDay = 1 }) {
  const bands = useMemo(
    () => [
      { id: "m1", bottom: "-10%", height: 95, duration: "16s", delay: "0s", opacity: 0.78 },
      { id: "m2", bottom: "18%", height: 80, duration: "22s", delay: "-7s", opacity: 0.55 },
      { id: "m3", bottom: "44%", height: 68, duration: "19s", delay: "-12s", opacity: 0.38 },
    ],
    []
  );
  return (
    <>
      {bands.map((b) => (
        <div
          key={b.id}
          className={`wx-mist-band ${isDay ? "wx-mist-day" : "wx-mist-night"}`}
          style={{
            bottom: b.bottom,
            height: b.height,
            opacity: b.opacity,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
