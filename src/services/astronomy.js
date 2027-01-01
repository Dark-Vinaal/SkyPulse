const SYNODIC_MONTH = 29.530588853;
const REF_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

const ECLIPSES_2026_2028 = {
  "2026-02-17": { category: "solar", type: "Annular Solar Eclipse" },
  "2026-03-03": { category: "lunar", type: "Total Lunar Eclipse" },
  "2026-08-12": { category: "solar", type: "Total Solar Eclipse" },
  "2026-08-28": { category: "lunar", type: "Partial Lunar Eclipse" },
  "2027-02-06": { category: "solar", type: "Annular Solar Eclipse" },
  "2027-02-20": { category: "lunar", type: "Penumbral Lunar Eclipse" },
  "2027-07-18": { category: "lunar", type: "Penumbral Lunar Eclipse" },
  "2027-08-02": { category: "solar", type: "Total Solar Eclipse" },
  "2027-08-17": { category: "lunar", type: "Penumbral Lunar Eclipse" },
  "2028-01-12": { category: "lunar", type: "Partial Lunar Eclipse" },
  "2028-01-26": { category: "solar", type: "Annular Solar Eclipse" },
  "2028-07-06": { category: "lunar", type: "Partial Lunar Eclipse" },
  "2028-07-22": { category: "solar", type: "Total Solar Eclipse" },
  "2028-12-31": { category: "lunar", type: "Total Lunar Eclipse" },
};

function getDateKey(dateStr) {
  if (typeof dateStr === "string" && /^\d{4}-\d{2}-\d{2}/.test(dateStr)) {
    return dateStr.slice(0, 10);
  }
  const d = dateStr ? new Date(dateStr) : new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getEclipseInfo(referenceDateStr) {
  const key = getDateKey(referenceDateStr);
  return ECLIPSES_2026_2028[key] || null;
}

function formatClock(totalMinutes) {
  const normalized = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mins).padStart(2, "0")} ${period}`;
}

function getMinutesFromIso(isoStr, fallback) {
  if (typeof isoStr !== "string") return fallback;
  const match = isoStr.match(/T(\d{2}):(\d{2})/);
  if (!match) return fallback;
  return Number(match[1]) * 60 + Number(match[2]);
}

export function getMoonPhaseInfo(referenceDateStr, sunriseStr, sunsetStr) {
  const now = referenceDateStr ? new Date(referenceDateStr) : new Date();
  const daysSince = (now.getTime() - REF_NEW_MOON_MS) / 86400000;
  const age = ((daysSince % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const phase = age / SYNODIC_MONTH;
  const illumination = Math.round(((1 - Math.cos(phase * 2 * Math.PI)) / 2) * 100);

  let name = "New moon";
  if (phase < 0.035 || phase >= 0.965) name = "New moon";
  else if (phase < 0.215) name = "Waxing crescent";
  else if (phase < 0.285) name = "First quarter";
  else if (phase < 0.465) name = "Waxing gibbous";
  else if (phase < 0.535) name = "Full moon";
  else if (phase < 0.715) name = "Waning gibbous";
  else if (phase < 0.785) name = "Last quarter";
  else name = "Waning crescent";

  const sunriseMin = getMinutesFromIso(sunriseStr, 390);
  const sunsetMin = getMinutesFromIso(sunsetStr, 1110);
  const shiftMin = phase * 1440;
  const eclipse = getEclipseInfo(referenceDateStr);

  return {
    name,
    phase,
    age: Math.round(age * 10) / 10,
    illumination,
    moonrise: formatClock(sunriseMin + shiftMin),
    moonset: formatClock(sunsetMin + shiftMin),
    eclipse,
  };
}
