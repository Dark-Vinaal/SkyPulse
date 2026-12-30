import React, { useMemo } from "react";
export default function ClearNight() {
  const stars = useMemo(() => {
    const list = [];
    for (let i = 0; i < 24; i += 1) {
      const r1 = Math.sin((i + 1) * 14.23) * 43758.5453;
      const r2 = Math.sin((i + 1) * 63.11) * 43758.5453;
      const r3 = Math.sin((i + 1) * 29.77) * 43758.5453;
      const rand1 = r1 - Math.floor(r1);
      const rand2 = r2 - Math.floor(r2);
      const rand3 = r3 - Math.floor(r3);
      list.push({
        id: `st-${i}`,
        left: `${6 + rand1 * 88}%`,
        top: `${8 + rand2 * 74}%`,
        size: 1.8 + rand3 * 2.4,
        duration: `${2.8 + rand2 * 3.2}s`,
        delay: `-${rand1 * 4}s`,
      });
    }
    return list;
  }, []);
  return (
    <>
      <div className="wx-moon-glow" aria-hidden="true" />
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 22,
          right: 28,
          opacity: 0.45,
        }}
      >
        <path
          d="M28 6a14 14 0 1 0 10 23A12 12 0 1 1 28 6Z"
          fill="#e2e8f0"
        />
      </svg>
      {stars.map((s) => (
        <div
          key={s.id}
          className="wx-star"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
