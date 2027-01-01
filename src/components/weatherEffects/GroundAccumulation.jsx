import React, { useMemo } from "react";

function seeded(i, salt) {
  const x = Math.sin((i + 1) * salt) * 43758.5453;
  return x - Math.floor(x);
}

export default function GroundAccumulation({ type = "none", intensity = 0.85, isDay = 1 }) {
  const { sparkles, settlers, ripples } = useMemo(() => {
    const sp = [];
    for (let i = 0; i < 18; i += 1) {
      sp.push({
        id: `sp-${i}`,
        left: `${4 + seeded(i, 15.73) * 92}%`,
        bottom: `${10 + seeded(i, 42.19) * 42}px`,
        size: 2.5 + seeded(i, 28.41) * 3.5,
        duration: `${2.2 + seeded(i, 61.33) * 3.4}s`,
        delay: `-${seeded(i, 19.77) * 4}s`,
      });
    }
    const st = [];
    for (let i = 0; i < 12; i += 1) {
      st.push({
        id: `st-${i}`,
        left: `${5 + seeded(i, 33.11) * 90}%`,
        bottom: `${40 + seeded(i, 11.43) * 26}px`,
        size: 3 + seeded(i, 47.83) * 3.2,
        dx: `${(seeded(i, 23.17) > 0.5 ? 1 : -1) * (6 + seeded(i, 59.13) * 14)}px`,
        duration: `${3.6 + seeded(i, 71.19) * 2.8}s`,
        delay: `-${seeded(i, 17.29) * 5}s`,
      });
    }
    const rp = [];
    for (let i = 0; i < 10; i += 1) {
      rp.push({
        id: `rp-${i}`,
        left: `${6 + seeded(i, 29.37) * 88}%`,
        bottom: `${12 + seeded(i, 53.71) * 36}px`,
        size: 24 + seeded(i, 14.13) * 28,
        duration: `${1.8 + seeded(i, 37.91) * 1.4}s`,
        delay: `-${seeded(i, 67.43) * 3}s`,
      });
    }
    return { sparkles: sp, settlers: st, ripples: rp };
  }, []);

  const isVisible = type === "snow" || type === "flood";
  const waveHeight = type === "flood" ? Math.round(76 + intensity * 40) : 112;

  return (
    <div
      className={`wx-ground-layer ${
        isVisible ? "wx-ground-visible" : "wx-ground-hidden"
      }`}
      style={{ height: `${waveHeight}px` }}
      aria-hidden="true"
    >
      {type === "snow" && (
        <>
          <svg
            className="wx-snowbank-svg"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="snowBack" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop
                  offset="0%"
                  stopColor={isDay ? "rgba(226, 240, 252, 0.78)" : "rgba(186, 220, 246, 0.42)"}
                />
                <stop
                  offset="100%"
                  stopColor={isDay ? "rgba(204, 228, 248, 0.9)" : "rgba(148, 194, 232, 0.56)"}
                />
              </linearGradient>
              <linearGradient id="snowFront" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop
                  offset="0%"
                  stopColor={isDay ? "rgba(255, 255, 255, 0.94)" : "rgba(232, 244, 255, 0.8)"}
                />
                <stop
                  offset="100%"
                  stopColor={isDay ? "rgba(226, 242, 254, 0.98)" : "rgba(186, 218, 244, 0.9)"}
                />
              </linearGradient>
            </defs>
            <path
              d="M0 54 C 160 22, 340 68, 560 40 C 780 12, 960 64, 1180 34 C 1300 18, 1380 42, 1440 32 L1440 120 L0 120 Z"
              fill="url(#snowBack)"
            />
            <path
              d="M0 72 C 180 44, 360 88, 580 58 C 820 26, 1020 82, 1240 54 C 1340 42, 1400 62, 1440 52 L1440 120 L0 120 Z"
              fill="url(#snowFront)"
            />
          </svg>
          {sparkles.map((s) => (
            <div
              key={s.id}
              className="wx-snow-sparkle"
              style={{
                left: s.left,
                bottom: s.bottom,
                width: s.size,
                height: s.size,
                animationDuration: s.duration,
                animationDelay: s.delay,
              }}
            />
          ))}
          {settlers.map((st) => (
            <div
              key={st.id}
              className="wx-snow-settle"
              style={{
                left: st.left,
                bottom: st.bottom,
                width: st.size,
                height: st.size,
                "--settle-dx": st.dx,
                animationDuration: st.duration,
                animationDelay: st.delay,
              }}
            />
          ))}
        </>
      )}

      {type === "flood" && (
        <>
          <div className="wx-wave-track wx-wave-track-back">
            {[0, 1].map((idx) => (
              <svg
                key={idx}
                className="wx-wave-svg"
                viewBox="0 0 1440 120"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 52 C 180 28, 360 76, 540 52 C 720 28, 900 76, 1080 52 C 1260 28, 1350 64, 1440 52 L1440 120 L0 120 Z"
                  fill="rgba(14, 116, 144, 0.28)"
                />
              </svg>
            ))}
          </div>
          <div className="wx-wave-track wx-wave-track-mid">
            {[0, 1].map((idx) => (
              <svg
                key={idx}
                className="wx-wave-svg"
                viewBox="0 0 1440 120"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 64 C 200 42, 400 84, 600 64 C 800 44, 1000 86, 1200 62 C 1320 48, 1380 72, 1440 64 L1440 120 L0 120 Z"
                  fill="rgba(2, 132, 199, 0.3)"
                />
              </svg>
            ))}
          </div>
          <div className="wx-wave-track wx-wave-track-front">
            {[0, 1].map((idx) => (
              <svg
                key={idx}
                className="wx-wave-svg"
                viewBox="0 0 1440 120"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 78 C 180 62, 360 94, 540 78 C 720 62, 900 94, 1080 78 C 1260 62, 1350 86, 1440 78 L1440 120 L0 120 Z"
                  fill="rgba(56, 189, 248, 0.26)"
                  stroke="rgba(186, 230, 253, 0.32)"
                  strokeWidth="1.2"
                />
              </svg>
            ))}
          </div>
          <div className="wx-water-shimmer" />
          {ripples.map((r) => (
            <div
              key={r.id}
              className="wx-water-ripple"
              style={{
                left: r.left,
                bottom: r.bottom,
                width: r.size,
                height: r.size,
                animationDuration: r.duration,
                animationDelay: r.delay,
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}
