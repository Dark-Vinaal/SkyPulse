import React, { useMemo } from "react";
import Raining from "./Raining";

export default function Thunderstorm() {
  const stormClouds = useMemo(
    () => [
      { id: "sc1", top: "-5%", width: "580px", height: "148px", blur: "24px", duration: "48s", delay: "-10s", opacity: 0.92 },
      { id: "sc2", top: "4%", width: "640px", height: "154px", blur: "28px", duration: "62s", delay: "-34s", opacity: 0.84 },
      { id: "sc3", top: "14%", width: "500px", height: "126px", blur: "22px", duration: "42s", delay: "-22s", opacity: 0.74 },
      { id: "sc4", top: "2%", width: "440px", height: "114px", blur: "26px", duration: "56s", delay: "-46s", opacity: 0.78 },
      { id: "sc5", top: "20%", width: "420px", height: "108px", blur: "24px", duration: "52s", delay: "-14s", opacity: 0.56 },
      { id: "sc6", top: "8%", width: "520px", height: "128px", blur: "26px", duration: "68s", delay: "-28s", opacity: 0.68 },
    ],
    []
  );

  return (
    <div className="wx-scene-wrap" aria-hidden="true">
      <Raining intensity="heavy" angle={16} dropCount={175} />
      {stormClouds.map((c) => (
        <div
          key={c.id}
          className="wx-cloud-layer wx-cloud-storm"
          style={{
            top: c.top,
            "--cw": c.width,
            "--ch": c.height,
            "--cblur": c.blur,
            opacity: c.opacity,
            animationDuration: c.duration,
            animationDelay: c.delay,
          }}
        >
          <div className="wx-cloud-shape" />
        </div>
      ))}
      <div className="wx-storm-flash" />
      <svg
        className="wx-lightning-bolt wx-bolt-1"
        viewBox="0 0 120 340"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M66 0 L42 108 L68 104 L34 222 L58 214 L24 340"
          stroke="#f5f3ff"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M48 158 L78 210 L70 238"
          stroke="#ddd6fe"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className="wx-lightning-bolt wx-bolt-2"
        viewBox="0 0 120 320"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M52 0 L72 96 L48 92 L78 198 L54 194 L82 320"
          stroke="#e0e7ff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
