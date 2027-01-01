import React, { useMemo } from "react";

export default function Morning() {
  const { wisps, bokehs } = useMemo(
    () => ({
      wisps: [
        { id: "mw1", top: "12%", width: "420px", height: "58px", blur: "24px", duration: "68s", delay: "-18s", opacity: 0.5 },
        { id: "mw2", top: "38%", width: "380px", height: "54px", blur: "22px", duration: "84s", delay: "-46s", opacity: 0.38 },
        { id: "mw3", top: "62%", width: "320px", height: "48px", blur: "24px", duration: "74s", delay: "-30s", opacity: 0.34 },
        { id: "mw4", top: "24%", width: "290px", height: "44px", blur: "20px", duration: "62s", delay: "-10s", opacity: 0.3 },
      ],
      bokehs: [
        { id: "mb1", top: "34%", right: "18%", size: 102, bx: "-30px", by: "-18px", duration: "16s", opacity: 0.46 },
        { id: "mb2", top: "52%", right: "32%", size: 62, bx: "-22px", by: "-14px", duration: "20s", opacity: 0.38 },
        { id: "mb3", top: "22%", right: "28%", size: 44, bx: "-16px", by: "12px", duration: "14s", opacity: 0.34 },
        { id: "mb4", top: "66%", right: "16%", size: 52, bx: "-18px", by: "-14px", duration: "18s", opacity: 0.3 },
        { id: "mb5", top: "44%", right: "48%", size: 36, bx: "-14px", by: "-10px", duration: "15s", opacity: 0.28 },
      ],
    }),
    []
  );

  return (
    <div className="wx-scene-wrap" aria-hidden="true">
      <div className="wx-morning-rays" />
      <div className="wx-morning-sun" />
      <div className="wx-morning-glow" />
      {wisps.map((w) => (
        <div
          key={w.id}
          className="wx-cloud-layer wx-cloud-wisp"
          style={{
            top: w.top,
            "--cw": w.width,
            "--ch": w.height,
            "--cblur": w.blur,
            opacity: w.opacity,
            animationDuration: w.duration,
            animationDelay: w.delay,
          }}
        >
          <div className="wx-cloud-shape" />
        </div>
      ))}
      {bokehs.map((b) => (
        <div
          key={b.id}
          className="wx-bokeh"
          style={{
            top: b.top,
            right: b.right,
            width: b.size,
            height: b.size,
            opacity: b.opacity,
            animationDuration: b.duration,
            "--bx": b.bx,
            "--by": b.by,
          }}
        />
      ))}
    </div>
  );
}
