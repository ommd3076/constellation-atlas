export function formatRa(raHours: number): string {
  const norm = ((raHours % 24) + 24) % 24;
  const totalSec = Math.round(norm * 3600) % 86400;
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
}

export function formatDec(decDeg: number): string {
  const sign = decDeg >= 0 ? "+" : "−";
  const abs = Math.abs(decDeg);
  const d = Math.floor(abs);
  const m = Math.floor((abs - d) * 60);
  return `${sign}${String(d).padStart(2, "0")}° ${String(m).padStart(2, "0")}′`;
}

export function formatAzimuthCompass(azDeg: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const norm = ((azDeg % 360) + 360) % 360;
  const disp = Number(norm.toFixed(1)) === 360 ? 0 : norm;
  const idx = Math.round(norm / 45) % 8;
  return `${disp.toFixed(1)}° ${dirs[idx]}`;
}

export function skyConditionLabel(sunAltDeg: number): string {
  if (sunAltDeg > 0) return "Daylight";
  if (sunAltDeg > -6) return "Civil Twilight";
  if (sunAltDeg > -12) return "Nautical Twilight";
  if (sunAltDeg > -18) return "Astronomical Twilight";
  return "True Night";
}
