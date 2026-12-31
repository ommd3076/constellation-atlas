import { equatorialToHorizontal, makeObserver } from "./coordinates";
import type { CityPreset } from "../types/astro";

export interface AltitudeSample {
  hourOffset: number;
  isoTime: string;
  altDeg: number;
  sunAltDeg: number;
}

export interface VisibilitySummary {
  circumpolar: boolean;
  neverRises: boolean;
  peakAltDeg: number;
  peakUtc: string;
  riseUtc: string | null;
  setUtc: string | null;
  samples: AltitudeSample[];
}

/**
 * Sample a celestial object's altitude across the next 24 hours in 30-minute steps
 * and derive approximate rise, culmination (transit), and set UTC times.
 */
export function computeVisibilityCurve(
  raHours: number,
  decDeg: number,
  startDate: Date,
  city: CityPreset
): VisibilitySummary {
  const observer = makeObserver(city);
  const samples: AltitudeSample[] = [];
  let peakAlt = -90;
  let peakUtc = startDate.toISOString();
  let riseUtc: string | null = null;
  let setUtc: string | null = null;

  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const dt = new Date(startDate.getTime() + i * 30 * 60 * 1000);
    const hor = equatorialToHorizontal(raHours, decDeg, dt, observer);
    // Approximate solar RA/Dec quickly using day-of-year so twilight shading stays instant.
    const dayOfYear =
      (dt.getTime() - Date.UTC(dt.getUTCFullYear(), 0, 0)) / 86400000;
    const sunRa = ((dayOfYear - 80) / 365.25) * 24;
    const sunDec = 23.44 * Math.sin(((dayOfYear - 80) / 365.25) * Math.PI * 2);
    const sunHor = equatorialToHorizontal(sunRa, sunDec, dt, observer);
    const iso = dt.toISOString();

    if (hor.altDeg > peakAlt) {
      peakAlt = hor.altDeg;
      peakUtc = iso;
    }
    if (i > 0) {
      const prev = samples[i - 1].altDeg;
      if (prev <= 0 && hor.altDeg > 0 && riseUtc === null) riseUtc = iso;
      if (prev >= 0 && hor.altDeg < 0 && setUtc === null) setUtc = iso;
    }
    samples.push({
      hourOffset: i * 0.5,
      isoTime: iso,
      altDeg: hor.altDeg,
      sunAltDeg: sunHor.altDeg,
    });
  }

  const allAbove = samples.every((s) => s.altDeg > 0);
  const allBelow = samples.every((s) => s.altDeg <= 0);

  return {
    circumpolar: allAbove,
    neverRises: allBelow,
    peakAltDeg: peakAlt,
    peakUtc,
    riseUtc,
    setUtc,
    samples,
  };
}
