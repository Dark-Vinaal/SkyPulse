import React, { useId } from "react";
import "./animatedWeatherIcons.css";

function AnimatedWeatherIcon({ icon = "cloudy", isDay = 1, size = 40, sx = {} }) {
  const uid = useId().replace(/:/g, "");
  const isDayFlag = Boolean(isDay);

  const renderSvg = () => {
    switch (icon) {
      case "clear":
        if (!isDayFlag) {
          return (
            <>
              <defs>
                <linearGradient id={`moon-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e0e7ff" />
                  <stop offset="55%" stopColor="#a5b4fc" />
                  <stop offset="100%" stopColor="#818cf8" />
                </linearGradient>
                <radialGradient id={`orb-${uid}`} cx="40%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#93c5fd" />
                </radialGradient>
              </defs>
              <g className="awi-moon-rock">
                <path
                  d="M36 14a18 18 0 1 0 14 29A15 15 0 1 1 36 14Z"
                  fill={`url(#moon-${uid})`}
                />
              </g>
              <circle
                className="awi-orb-pulse"
                cx="46"
                cy="18"
                r="3.2"
                fill={`url(#orb-${uid})`}
              />
              <circle
                className="awi-orb-pulse awi-orb-delay-1"
                cx="53"
                cy="27"
                r="2.1"
                fill="#c7d2fe"
              />
              <circle
                className="awi-orb-pulse awi-orb-delay-2"
                cx="39"
                cy="12"
                r="1.9"
                fill="#e0e7ff"
              />
            </>
          );
        }
        return (
          <>
            <defs>
              <radialGradient id={`sun-${uid}`} cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#fff3b0" />
                <stop offset="55%" stopColor="#ffd54f" />
                <stop offset="100%" stopColor="#ff9800" />
              </radialGradient>
            </defs>
            <g className="awi-sun-spin" stroke="#ffd54f" strokeWidth="3.2" strokeLinecap="round">
              <line x1="32" y1="8" x2="32" y2="14" />
              <line x1="32" y1="50" x2="32" y2="56" />
              <line x1="8" y1="32" x2="14" y2="32" />
              <line x1="50" y1="32" x2="56" y2="32" />
              <line x1="15" y1="15" x2="19.5" y2="19.5" />
              <line x1="44.5" y1="44.5" x2="49" y2="49" />
              <line x1="49" y1="15" x2="44.5" y2="19.5" />
              <line x1="19.5" y1="44.5" x2="15" y2="49" />
            </g>
            <circle
              className="awi-sun-pulse"
              cx="32"
              cy="32"
              r="14"
              fill={`url(#sun-${uid})`}
            />
          </>
        );

      case "partly_cloudy":
        return (
          <>
            <defs>
              <radialGradient id={`psun-${uid}`} cx="38%" cy="35%" r="65%">
                <stop offset="0%" stopColor={isDayFlag ? "#fff3b0" : "#e0e7ff"} />
                <stop offset="60%" stopColor={isDayFlag ? "#ffd54f" : "#a5b4fc"} />
                <stop offset="100%" stopColor={isDayFlag ? "#fb8c00" : "#6366f1"} />
              </radialGradient>
              <linearGradient id={`pcloud-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#dce7f3" />
              </linearGradient>
            </defs>
            {isDayFlag ? (
              <circle
                className="awi-sun-peek"
                cx="40"
                cy="24"
                r="12"
                fill={`url(#psun-${uid})`}
              />
            ) : (
              <g className="awi-moon-rock">
                <path
                  d="M42 12a11 11 0 1 0 9 17.5A9.5 9.5 0 1 1 42 12Z"
                  fill={`url(#psun-${uid})`}
                />
              </g>
            )}
            <g className="awi-cloud-drift">
              <path
                d="M17 45h27a9 9 0 0 0 .8-17.96A12 12 0 0 0 22.4 24.6 10.2 10.2 0 0 0 17 45Z"
                fill={`url(#pcloud-${uid})`}
              />
            </g>
          </>
        );

      case "cloudy":
        return (
          <>
            <defs>
              <linearGradient id={`cback-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
              <linearGradient id={`cfront-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
            </defs>
            <g className="awi-cloud-drift-back">
              <path
                d="M24 34h21a7.5 7.5 0 0 0 .6-14.95A9.8 9.8 0 0 0 27.6 17a8.2 8.2 0 0 0-3.6 17Z"
                fill={`url(#cback-${uid})`}
              />
            </g>
            <g className="awi-cloud-drift">
              <path
                d="M16 47h28a9.2 9.2 0 0 0 .8-18.35A12.4 12.4 0 0 0 21.8 26.2 10.5 10.5 0 0 0 16 47Z"
                fill={`url(#cfront-${uid})`}
              />
            </g>
          </>
        );

      case "drizzle":
      case "rain":
      case "heavy_rain": {
        const isHeavy = icon === "heavy_rain";
        const isLight = icon === "drizzle";
        const dropClass = isHeavy ? "awi-rain-pill awi-rain-pill-fast" : "awi-rain-pill";
        return (
          <>
            <defs>
              <linearGradient id={`rcloud-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isLight ? "#cbd5e1" : "#94a3b8"} />
                <stop offset="100%" stopColor={isLight ? "#64748b" : "#475569"} />
              </linearGradient>
              <linearGradient id={`rback-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>
            <g className="awi-cloud-bob">
              <path
                d="M27 29h19a6.8 6.8 0 0 0 .5-13.55A8.8 8.8 0 0 0 30 13.6a7.6 7.6 0 0 0-3 15.4Z"
                fill={`url(#rback-${uid})`}
              />
              <path
                d="M16 39h29a8.6 8.6 0 0 0 .7-17.15A11.4 11.4 0 0 0 23.4 19.6 9.8 9.8 0 0 0 16 39Z"
                fill={`url(#rcloud-${uid})`}
              />
            </g>
            <g fill={isLight ? "#7dd3fc" : "#38bdf8"}>
              <rect
                className={`${dropClass} awi-rain-d1`}
                x="22"
                y="42"
                width="3.6"
                height={isHeavy ? "11" : "8.5"}
                rx="2"
                transform="rotate(20 23.8 46)"
              />
              <rect
                className={`${dropClass} awi-rain-d2`}
                x="32"
                y="43"
                width="3.6"
                height={isHeavy ? "11" : "8.5"}
                rx="2"
                transform="rotate(20 33.8 47)"
              />
              <rect
                className={`${dropClass} awi-rain-d3`}
                x="42"
                y="41"
                width="3.6"
                height={isHeavy ? "11" : "8.5"}
                rx="2"
                transform="rotate(20 43.8 45)"
              />
              {isHeavy && (
                <rect
                  className={`${dropClass} awi-rain-d4`}
                  x="27"
                  y="45"
                  width="3.4"
                  height="9.5"
                  rx="2"
                  transform="rotate(20 28.7 49)"
                />
              )}
            </g>
          </>
        );
      }

      case "thunder":
        return (
          <>
            <defs>
              <linearGradient id={`tcloud-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
            </defs>
            <g className="awi-cloud-bob">
              <path
                d="M16 37h29a8.6 8.6 0 0 0 .7-17.15A11.4 11.4 0 0 0 23.4 17.6 9.8 9.8 0 0 0 16 37Z"
                fill={`url(#tcloud-${uid})`}
              />
            </g>
            <path
              className="awi-bolt-flash"
              d="M34 34l-7 13h6l-3 11 11-15h-6l4-9h-5Z"
              fill="#fde047"
            />
            <g fill="#60a5fa">
              <rect
                className="awi-rain-pill awi-rain-pill-fast awi-rain-d1"
                x="20"
                y="40"
                width="3.2"
                height="8.5"
                rx="1.6"
                transform="rotate(20 21.6 44)"
              />
              <rect
                className="awi-rain-pill awi-rain-pill-fast awi-rain-d3"
                x="43"
                y="40"
                width="3.2"
                height="8.5"
                rx="1.6"
                transform="rotate(20 44.6 44)"
              />
            </g>
          </>
        );

      case "snow":
      case "sleet":
        return (
          <>
            <defs>
              <linearGradient id={`scloud-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>
            <g className="awi-cloud-bob">
              <path
                d="M16 38h29a8.6 8.6 0 0 0 .7-17.15A11.4 11.4 0 0 0 23.4 18.6 9.8 9.8 0 0 0 16 38Z"
                fill={`url(#scloud-${uid})`}
              />
            </g>
            <g fill="#e0f2fe">
              <circle className="awi-flake-fall awi-flake-d1" cx="22" cy="44" r="2.8" />
              <circle className="awi-flake-fall awi-flake-d2" cx="32" cy="46" r="3.1" />
              <circle className="awi-flake-fall awi-flake-d3" cx="42" cy="44" r="2.6" />
            </g>
          </>
        );

      case "fog":
        return (
          <>
            <rect
              className="awi-mist-bar"
              x="12"
              y="20"
              width="36"
              height="4.6"
              rx="2.3"
              fill="#cbd5e1"
            />
            <rect
              className="awi-mist-bar awi-mist-d2"
              x="16"
              y="30"
              width="38"
              height="4.6"
              rx="2.3"
              fill="#e2e8f0"
            />
            <rect
              className="awi-mist-bar awi-mist-d3"
              x="10"
              y="40"
              width="34"
              height="4.6"
              rx="2.3"
              fill="#94a3b8"
            />
          </>
        );

      default:
        return (
          <path
            d="M16 44h28a9 9 0 0 0 .8-17.96A12 12 0 0 0 22 23.6 10.2 10.2 0 0 0 16 44Z"
            fill="#cbd5e1"
          />
        );
    }
  };

  return (
    <svg
      className="awi-root"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      style={sx}
    >
      {renderSvg()}
    </svg>
  );
}

export default React.memo(AnimatedWeatherIcon);
