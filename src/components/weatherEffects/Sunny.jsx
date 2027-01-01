import React, { useMemo } from "react";

export default function Sunny({ rayOpacity = 0.36 }) {
  const { bokehs, wisps } = useMemo(
    () => ({
      bokehs: [
        { id: "b1", top: "12%", right: "14%", size: 126, bx: "-36px", by: "26px", duration: "14s", opacity: 0.56 },
        { id: "b2", top: "26%", right: "26%", size: 82, bx: "-28px", by: "18px", duration: "18s", opacity: 0.48 },
        { id: "b3", top: "42%", right: "38%", size: 58, bx: "-22px", by: "24px", duration: "15s", opacity: 0.42 },
        { id: "b4", top: "60%", right: "48%", size: 38, bx: "-18px", by: "14px", duration: "12s", opacity: 0.38 },
        { id: "b5", top: "20%", right: "44%", size: 48, bx: "20px", by: "16px", duration: "20s", opacity: 0.34 },
        { id: "b6", top: "74%", right: "22%", size: 70, bx: "-24px", by: "-18px", duration: "22s", opacity: 0.28 },
        { id: "b7", top: "34%", right: "10%", size: 44, bx: "-16px", by: "22px", duration: "16s", opacity: 0.36 },
      ],
      wisps: [
        { id: "w1", top: "10%", width: "380px", height: "54px", blur: "22px", duration: "62s", delay: "-14s", opacity: 0.52 },
        { id: "w2", top: "30%", width: "440px", height: "64px", blur: "26px", duration: "78s", delay: "-42s", opacity: 0.4 },
        { id: "w3", top: "54%", width: "340px", height: "50px", blur: "22px", duration: "70s", delay: "-28s", opacity: 0.32 },
        { id: "w4", top: "74%", width: "400px", height: "56px", blur: "24px", duration: "88s", delay: "-60s", opacity: 0.26 },
        { id: "w5", top: "20%", width: "260px", height: "42px", blur: "18px", duration: "54s", delay: "-8s", opacity: 0.3 },
      ],
    }),
    []
  );

  return (
    <div className="wx-scene-wrap" aria-hidden="true">
      <div className="wx-sun-rays" style={{ "--ray-opacity": rayOpacity }} />
      <div className="wx-sun-core" />
      <div className="wx-horizon-glow" />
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
