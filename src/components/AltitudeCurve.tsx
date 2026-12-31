import { useMemo } from "react";
import { computeVisibilityCurve } from "../astro/ephemeris";
import type { CityPreset } from "../types/astro";

interface AltitudeCurveProps {
  raHours: number;
  decDeg: number;
  date: Date;
  city: CityPreset;
}

export function AltitudeCurve({ raHours, decDeg, date, city }: AltitudeCurveProps) {
  const vis = useMemo(
    () => computeVisibilityCurve(raHours, decDeg, date, city),
    [raHours, decDeg, date, city]
  );

  const w = 310;
  const h = 86;
  const yForAlt = (alt: number) => h - 10 - ((alt + 90) / 180) * (h - 18);
  const horizonY = yForAlt(0);

  const polyline = vis.samples
    .map((s, idx) => {
      const x = (idx / (vis.samples.length - 1)) * w;
      return `${x.toFixed(1)},${yForAlt(s.altDeg).toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="alt-curve-wrap">
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--ink-muted)", marginBottom: 6 }}>
        <span className="mono">24H ALTITUDE CURVE</span>
        <span className="mono tabular">Peak {vis.peakAltDeg.toFixed(0)}°</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} role="img" aria-label={`24-hour altitude curve peaking at ${vis.peakAltDeg.toFixed(0)} degrees`}>
        <line x1={0} y1={horizonY} x2={w} y2={horizonY} stroke="rgba(228,182,94,0.4)" strokeDasharray="4 4" />
        <polyline fill="none" stroke="#E4B65E" strokeWidth="2" points={polyline} />
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--ink-secondary)", marginTop: 4 }} className="mono tabular">
        <span>
          {vis.circumpolar
            ? "Circumpolar"
            : vis.neverRises
            ? "Never rises"
            : vis.riseUtc
            ? `Rise ${vis.riseUtc.slice(11, 16)}Z`
            : "Already up"}
        </span>
        <span>
          {vis.setUtc ? `Set ${vis.setUtc.slice(11, 16)}Z` : "Peak " + vis.peakUtc.slice(11, 16) + "Z"}
        </span>
      </div>
    </div>
  );
}
