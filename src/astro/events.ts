import { equatorialToHorizontal, makeObserver } from "./coordinates";
import { computeSolarSystem, moonPhaseLabel } from "./solarSystem";
import { DEEP_SKY_OBJECTS } from "../data/deepSky";
import { CONSTELLATION_FIGURES } from "../data/figures";
import { IAU_BY_ABBR } from "../data/iau";
import { activeMeteorShowers, type MeteorShower } from "../data/meteorShowers";
import type { CityPreset } from "../types/astro";

export interface TonightHighlight {
  kind: "constellation" | "planet" | "dso";
  id: string;
  label: string;
  altDeg: number;
  detail: string;
}

export interface TonightReport {
  moonIllumPct: number;
  moonPhase: string;
  darkSkyNote: string;
  showers: MeteorShower[];
  highlights: TonightHighlight[];
}

export function buildTonightReport(date: Date, city: CityPreset): TonightReport {
  const observer = makeObserver(city);
  const solar = computeSolarSystem(date, city);
  const moon = solar.find((b) => b.id === "moon")!;
  const moonPct = moon.illuminationPct ?? 0;
  const phase = moonPhaseLabel(moon.phaseAngleDeg ?? 0);
  const darkSkyNote =
    moon.hor.altDeg <= 0
      ? "Moon below horizon — ideal dark sky window for nebulae and galaxies."
      : moonPct > 70
      ? `Bright ${phase} (${moonPct}%) washes out faint deep-sky targets.`
      : `Moderate ${phase} (${moonPct}%) — strong conditions for constellations and clusters.`;

  const highlights: TonightHighlight[] = [];
  for (const b of solar) {
    if (b.kind === "planet" && b.hor.altDeg > 10) {
      highlights.push({
        kind: "planet",
        id: b.id,
        label: b.name,
        altDeg: b.hor.altDeg,
        detail: `Mag ${b.magnitude.toFixed(1)} · ${b.distAu.toFixed(2)} AU`,
      });
    }
  }
  for (const fig of CONSTELLATION_FIGURES) {
    const hor = equatorialToHorizontal(fig.centerRaHours, fig.centerDecDeg, date, observer);
    if (hor.altDeg > 25) {
      highlights.push({
        kind: "constellation",
        id: fig.abbr,
        label: IAU_BY_ABBR.get(fig.abbr)?.name ?? fig.abbr,
        altDeg: hor.altDeg,
        detail: `${fig.season} figure`,
      });
    }
  }
  for (const dso of DEEP_SKY_OBJECTS) {
    const hor = equatorialToHorizontal(dso.raHours, dso.decDeg, date, observer);
    if (hor.altDeg > 22 && dso.vmag < 5.0) {
      highlights.push({
        kind: "dso",
        id: dso.id,
        label: `${dso.catalog} · ${dso.name}`,
        altDeg: hor.altDeg,
        detail: `${dso.kind} · Mag ${dso.vmag.toFixed(1)}`,
      });
    }
  }

  highlights.sort((a, b) => b.altDeg - a.altDeg);
  return {
    moonIllumPct: moonPct,
    moonPhase: phase,
    darkSkyNote,
    showers: activeMeteorShowers(date),
    highlights: highlights.slice(0, 10),
  };
}
