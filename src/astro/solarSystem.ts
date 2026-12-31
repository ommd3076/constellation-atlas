import * as Astronomy from "astronomy-engine";
import { equatorialToHorizontal } from "./coordinates";
import type { CityPreset, HorizontalCoord } from "../types/astro";

export interface SolarSystemBodyState {
  id: string;
  name: string;
  kind: "star" | "moon" | "planet";
  raHours: number;
  decDeg: number;
  hor: HorizontalCoord;
  distAu: number;
  magnitude: number;
  phaseAngleDeg?: number;
  illuminationPct?: number;
  color: string;
  radiusPx: number;
  summary: string;
}

const BODIES: {
  id: string;
  name: string;
  body: Astronomy.Body;
  kind: "star" | "moon" | "planet";
  color: string;
  radiusPx: number;
  summary: string;
}[] = [
  { id: "sun", name: "Sun", body: Astronomy.Body.Sun, kind: "star", color: "#FFE299", radiusPx: 26, summary: "G2V host star; defines twilight, seasons, and the ecliptic plane." },
  { id: "moon", name: "Moon", body: Astronomy.Body.Moon, kind: "moon", color: "#E9ECF2", radiusPx: 20, summary: "Earth's natural satellite; phase angle governs sky brightness for deep-sky observing." },
  { id: "mercury", name: "Mercury", body: Astronomy.Body.Mercury, kind: "planet", color: "#C8BFB0", radiusPx: 9, summary: "Innermost rocky planet visible briefly near twilight horizons." },
  { id: "venus", name: "Venus", body: Astronomy.Body.Venus, kind: "planet", color: "#FFF2D6", radiusPx: 14, summary: "Brightest planet in the sky — morning or evening star beneath dense sulfuric clouds." },
  { id: "mars", name: "Mars", body: Astronomy.Body.Mars, kind: "planet", color: "#E98A63", radiusPx: 11, summary: "Iron-oxide desert world displaying strong seasonal opposition brightness swings." },
  { id: "jupiter", name: "Jupiter", body: Astronomy.Body.Jupiter, kind: "planet", color: "#E8C89E", radiusPx: 16, summary: "Largest gas giant; four Galilean moons visible in small binoculars." },
  { id: "saturn", name: "Saturn", body: Astronomy.Body.Saturn, kind: "planet", color: "#E6D29C", radiusPx: 14, summary: "Ringed gas giant shining softly along the ecliptic." },
  { id: "uranus", name: "Uranus", body: Astronomy.Body.Uranus, kind: "planet", color: "#9CDCE6", radiusPx: 8, summary: "Ice giant tilted 98° on its axis, near the naked-eye limit in dark skies." },
  { id: "neptune", name: "Neptune", body: Astronomy.Body.Neptune, kind: "planet", color: "#7AA6FF", radiusPx: 8, summary: "Outermost ice giant requiring binoculars or a telescope to resolve." },
];

export function computeSolarSystem(date: Date, city: CityPreset): SolarSystemBodyState[] {
  const observer = new Astronomy.Observer(city.lat, city.lon, city.elevationM);
  return BODIES.map((spec) => {
    const eq = Astronomy.Equator(spec.body, date, observer, true, true);
    const hor = equatorialToHorizontal(eq.ra, eq.dec, date, observer);
    const illum = Astronomy.Illumination(spec.body, date);
    let illuminationPct: number | undefined;
    let phaseAngleDeg: number | undefined;
    if (spec.body === Astronomy.Body.Moon) {
      illuminationPct = Math.round(illum.phase_fraction * 100);
      phaseAngleDeg = Astronomy.MoonPhase(date);
    } else if (spec.kind === "planet") {
      illuminationPct = Math.round(illum.phase_fraction * 100);
      phaseAngleDeg = Math.round(illum.phase_angle);
    }
    return {
      id: spec.id,
      name: spec.name,
      kind: spec.kind,
      raHours: eq.ra,
      decDeg: eq.dec,
      hor,
      distAu: eq.dist,
      magnitude: illum.mag,
      phaseAngleDeg,
      illuminationPct,
      color: spec.color,
      radiusPx: spec.radiusPx,
      summary: spec.summary,
    };
  });
}

export function moonPhaseLabel(phaseDeg: number): string {
  const p = ((phaseDeg % 360) + 360) % 360;
  if (p < 22 || p >= 338) return "New Moon";
  if (p < 68) return "Waxing Crescent";
  if (p < 112) return "First Quarter";
  if (p < 158) return "Waxing Gibbous";
  if (p < 202) return "Full Moon";
  if (p < 248) return "Waning Gibbous";
  if (p < 292) return "Last Quarter";
  return "Waning Crescent";
}
