import React, { useMemo } from "react";
export default function Snowy({ isDay = 1 }) {
  const flakes = useMemo(() => {
    const list = [];
    for (let i = 0; i < 28; i += 1) {
      const r1 = Math.sin((i + 1) * 19.31) * 43758.5453;
      const r2 = Math.sin((i + 1) * 41.73) * 43758.5453;
      const r3 = Math.sin((i + 1) * 73.17) * 43758.5453;
      const rand1 = r1 - Math.floor(r1);
      const rand2 = r2 - Math.floor(r2);
      const rand3 = r3 - Math.floor(r3);
      const size = 3 + rand1 * 5;
      list.push({
        id: `sn-${i}`,
        left: `${rand2 * 98}%`,
        size,
        duration: `${5.5 + rand3 * 5}s`,
        delay: `-${rand1 * 8}s`,
        blur: rand1 > 0.65 ? "1.2px" : "0px",
        opacity: 0.45 + rand3 * 0.45,
        sway: `${(rand2 > 0.5 ? 1 : -1) * (10 + rand3 * 16)}px`,
      });
    }
    return list;
  }, []);
  return (
    <>
      {flakes.map((f) => (
        <div
          key={f.id}
          className={`wx-snowflake ${isDay ? "wx-snowflake-day" : "wx-snowflake-night"}`}
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            filter: `blur(${f.blur})`,
            animationDuration: f.duration,
            animationDelay: f.delay,
            "--flake-opacity": f.opacity,
            "--flake-sway": f.sway,
          }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
