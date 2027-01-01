import React, { useMemo } from "react";

function seeded(i, salt) {
  const x = Math.sin((i + 1) * salt) * 43758.5453;
  return x - Math.floor(x);
}

export default function Snowy({ isDay = 1, flakeCount = 120 }) {
  const flakes = useMemo(() => {
    const count = Math.max(flakeCount, 120);
    const list = [];
    for (let i = 0; i < count; i += 1) {
      const r1 = seeded(i, 19.31);
      const r2 = seeded(i, 41.73);
      const r3 = seeded(i, 73.17);
      const layer = r1 < 0.4 ? 0 : r1 < 0.76 ? 1 : 2;
      const size = layer === 0 ? 2.4 + r3 * 1.6 : layer === 1 ? 4.2 + r3 * 2.2 : 6.2 + r3 * 3.2;
      const duration = layer === 0 ? 15 + r3 * 6 : layer === 1 ? 10 + r3 * 4 : 7 + r3 * 3;
      list.push({
        id: `sn-${i}`,
        left: `${r2 * 100}%`,
        size,
        duration: `${duration}s`,
        delay: `-${r1 * 18}s`,
        blur: layer === 0 ? "1.6px" : layer === 1 ? "0.5px" : "0px",
        opacity: layer === 0 ? 0.38 + r3 * 0.2 : layer === 1 ? 0.62 + r3 * 0.22 : 0.85 + r3 * 0.14,
        sway: `${(r2 > 0.5 ? 1 : -1) * (16 + r3 * 34)}px`,
      });
    }
    return list;
  }, [flakeCount]);

  return (
    <div className="wx-scene-wrap" aria-hidden="true">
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
            "--sf-op": f.opacity,
            "--sf-sway": f.sway,
          }}
        />
      ))}
    </div>
  );
}
