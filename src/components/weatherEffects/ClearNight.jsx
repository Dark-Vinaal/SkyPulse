import React, { useMemo } from "react";

function seeded(i, salt) {
  const x = Math.sin((i + 1) * salt) * 43758.5453;
  return x - Math.floor(x);
}

export default function ClearNight() {
  const { farStars, midStars, nearStars, comets } = useMemo(() => {
    const far = [];
    for (let i = 0; i < 126; i += 1) {
      far.push({
        id: `sf-${i}`,
        left: `${seeded(i, 12.9898) * 100}%`,
        top: `${seeded(i, 78.233) * 96}%`,
        size: 1 + seeded(i, 31.17) * 0.65,
        duration: `${4.2 + seeded(i, 45.73) * 5.2}s`,
        delay: `-${seeded(i, 19.31) * 7}s`,
        min: 0.14 + seeded(i, 61.13) * 0.16,
        max: 0.48 + seeded(i, 23.41) * 0.24,
      });
    }
    const mid = [];
    for (let i = 0; i < 58; i += 1) {
      mid.push({
        id: `sm-${i}`,
        left: `${seeded(i, 17.41) * 100}%`,
        top: `${seeded(i, 53.79) * 90}%`,
        size: 1.55 + seeded(i, 29.11) * 0.85,
        duration: `${3 + seeded(i, 41.93) * 3.8}s`,
        delay: `-${seeded(i, 67.29) * 6}s`,
        min: 0.28 + seeded(i, 11.77) * 0.18,
        max: 0.78 + seeded(i, 37.53) * 0.22,
      });
    }
    const near = [];
    for (let i = 0; i < 28; i += 1) {
      near.push({
        id: `sn-${i}`,
        left: `${seeded(i, 21.83) * 96 + 2}%`,
        top: `${seeded(i, 63.47) * 82 + 2}%`,
        size: 2.5 + seeded(i, 43.21) * 1.25,
        duration: `${2.2 + seeded(i, 71.13) * 2.8}s`,
        delay: `-${seeded(i, 14.97) * 5}s`,
        min: 0.52,
        max: 1,
      });
    }
    const shooting = [
      { id: "cm-1", top: "10%", left: "12%", angle: "22deg", length: "160px", duration: "12s", delay: "-2s" },
      { id: "cm-2", top: "24%", left: "48%", angle: "28deg", length: "135px", duration: "16s", delay: "-10s" },
      { id: "cm-3", top: "7%", left: "62%", angle: "18deg", length: "175px", duration: "20s", delay: "-6s" },
      { id: "cm-4", top: "36%", left: "6%", angle: "25deg", length: "125px", duration: "24s", delay: "-18s" },
      { id: "cm-5", top: "18%", left: "78%", angle: "32deg", length: "145px", duration: "19s", delay: "-13s" },
    ];
    return { farStars: far, midStars: mid, nearStars: near, comets: shooting };
  }, []);

  return (
    <div className="wx-scene-wrap" aria-hidden="true">
      <div className="wx-night-nebula-a" />
      <div className="wx-night-nebula-b" />
      <div className="wx-moon-halo" />
      <svg className="wx-moon-disc" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="moonFill" cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#f8fbff" />
            <stop offset="100%" stopColor="#bfdbfe" />
          </radialGradient>
        </defs>
        <path
          d="M40 8a22 22 0 1 0 16 36A19 19 0 1 1 40 8Z"
          fill="url(#moonFill)"
        />
      </svg>
      {farStars.map((s) => (
        <div
          key={s.id}
          className="wx-star wx-star-far"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDuration: s.duration,
            animationDelay: s.delay,
            "--star-min": s.min,
            "--star-max": s.max,
          }}
        />
      ))}
      {midStars.map((s) => (
        <div
          key={s.id}
          className="wx-star wx-star-mid"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDuration: s.duration,
            animationDelay: s.delay,
            "--star-min": s.min,
            "--star-max": s.max,
          }}
        />
      ))}
      {nearStars.map((s) => (
        <div
          key={s.id}
          className="wx-star wx-star-near"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDuration: s.duration,
            animationDelay: s.delay,
            "--star-min": s.min,
            "--star-max": s.max,
          }}
        />
      ))}
      {comets.map((c) => (
        <div
          key={c.id}
          className="wx-comet-track"
          style={{
            top: c.top,
            left: c.left,
            "--comet-angle": c.angle,
            "--comet-length": c.length,
          }}
        >
          <div
            className="wx-comet"
            style={{
              animationDuration: c.duration,
              animationDelay: c.delay,
            }}
          />
        </div>
      ))}
    </div>
  );
}
