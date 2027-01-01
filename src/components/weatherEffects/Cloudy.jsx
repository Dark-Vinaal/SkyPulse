import React, { useMemo } from "react";

export default function Cloudy({ isDay = 1 }) {
  const clouds = useMemo(
    () => [
      { id: "c1", top: "2%", width: "380px", height: "88px", blur: "18px", duration: "54s", delay: "-12s", opacity: 0.72 },
      { id: "c2", top: "14%", width: "460px", height: "110px", blur: "22px", duration: "74s", delay: "-38s", opacity: 0.64 },
      { id: "c3", top: "26%", width: "320px", height: "78px", blur: "16px", duration: "48s", delay: "-22s", opacity: 0.56 },
      { id: "c4", top: "40%", width: "520px", height: "120px", blur: "26px", duration: "86s", delay: "-56s", opacity: 0.5 },
      { id: "c5", top: "54%", width: "380px", height: "90px", blur: "20px", duration: "64s", delay: "-16s", opacity: 0.44 },
      { id: "c6", top: "68%", width: "440px", height: "98px", blur: "24px", duration: "78s", delay: "-44s", opacity: 0.38 },
      { id: "c7", top: "10%", width: "280px", height: "68px", blur: "16px", duration: "60s", delay: "-48s", opacity: 0.48 },
      { id: "c8", top: "80%", width: "480px", height: "104px", blur: "26px", duration: "90s", delay: "-26s", opacity: 0.34 },
      { id: "c9", top: "32%", width: "260px", height: "62px", blur: "14px", duration: "44s", delay: "-6s", opacity: 0.42 },
      { id: "c10", top: "60%", width: "340px", height: "80px", blur: "20px", duration: "68s", delay: "-32s", opacity: 0.36 },
    ],
    []
  );

  return (
    <div className="wx-scene-wrap" aria-hidden="true">
      {isDay ? (
        <div
          className="wx-sun-core"
          style={{ opacity: 0.36, width: 380, height: 380 }}
        />
      ) : (
        <div className="wx-moon-halo" style={{ opacity: 0.48 }} />
      )}
      {clouds.map((c) => (
        <div
          key={c.id}
          className={`wx-cloud-layer ${isDay ? "wx-cloud-day" : "wx-cloud-night"}`}
          style={{
            top: c.top,
            "--cw": c.width,
            "--ch": c.height,
            "--cblur": c.blur,
            opacity: isDay ? c.opacity : c.opacity * 0.85,
            animationDuration: c.duration,
            animationDelay: c.delay,
          }}
        >
          <div className="wx-cloud-shape" />
        </div>
      ))}
    </div>
  );
}
