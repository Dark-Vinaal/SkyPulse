import React, { useMemo } from "react";

function seeded(i, salt) {
  const x = Math.sin((i + 1) * salt) * 43758.5453;
  return x - Math.floor(x);
}

export default function Raining({ intensity = "normal", angle = 13, dropCount }) {
  const drops = useMemo(() => {
    const base =
      intensity === "light" ? 84 : intensity === "heavy" ? 175 : 138;
    const count = dropCount ? Math.max(dropCount, base) : base;

    const list = [];
    for (let i = 0; i < count; i += 1) {
      const depthRoll = seeded(i, 12.9898);
      const layer = depthRoll < 0.4 ? 0 : depthRoll < 0.76 ? 1 : 2;
      const baseHeight =
        intensity === "light"
          ? 24 + layer * 14
          : intensity === "heavy"
          ? 56 + layer * 28
          : 40 + layer * 22;
      const baseDur =
        intensity === "light"
          ? 1.55 - layer * 0.3
          : intensity === "heavy"
          ? 0.7 - layer * 0.14
          : 0.96 - layer * 0.2;

      list.push({
        id: `rd-${intensity}-${i}`,
        left: `${seeded(i, 78.233) * 100}%`,
        height: `${baseHeight + seeded(i, 39.425) * 18}px`,
        width: layer === 2 ? "1.9px" : layer === 1 ? "1.3px" : "0.95px",
        opacity:
          intensity === "light"
            ? 0.24 + layer * 0.16
            : 0.26 + layer * 0.24,
        duration: `${baseDur + seeded(i, 21.71) * 0.24}s`,
        delay: `-${seeded(i, 53.17) * 2.6}s`,
      });
    }
    return list;
  }, [intensity, dropCount]);

  const variantClass =
    intensity === "light"
      ? "wx-rain-drop-light"
      : intensity === "heavy"
      ? "wx-rain-drop-heavy"
      : "wx-rain-drop-normal";

  return (
    <div className="wx-scene-wrap" aria-hidden="true">
      <div className="wx-rain-haze" />
      <div className="wx-rain-plane" style={{ "--rain-angle": `${angle}deg` }}>
        {drops.map((d) => (
          <div
            key={d.id}
            className={`wx-rain-drop ${variantClass}`}
            style={{
              left: d.left,
              width: d.width,
              height: d.height,
              opacity: d.opacity,
              animationDuration: d.duration,
              animationDelay: d.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}
