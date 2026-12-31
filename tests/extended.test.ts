import { describe, expect, it } from "vitest";
import { CITY_PRESETS } from "../src/astro/cities";
import { computeVisibilityCurve } from "../src/astro/ephemeris";
import { buildTonightReport } from "../src/astro/events";
import { computeSolarSystem, moonPhaseLabel } from "../src/astro/solarSystem";
import { ASTERISMS } from "../src/data/asterisms";
import { DEEP_SKY_OBJECTS } from "../src/data/deepSky";
import { CONSTELLATION_FIGURES } from "../src/data/figures";
import { activeMeteorShowers } from "../src/data/meteorShowers";
import { STAR_BY_ID, STAR_CATALOG } from "../src/data/stars";

describe("expanded celestial observatory features", () => {
  it("expands catalog to 33 plotted constellation figures and 99+ stars", () => {
    expect(CONSTELLATION_FIGURES.length).toBeGreaterThanOrEqual(33);
    expect(STAR_CATALOG.length).toBeGreaterThanOrEqual(130);
    for (const ast of ASTERISMS) {
      for (const [a, b] of ast.segments) {
        expect(STAR_BY_ID.has(a)).toBe(true);
        expect(STAR_BY_ID.has(b)).toBe(true);
      }
    }
  });

  it("computes live Sun, Moon, and 7 planets within physical bounds", () => {
    const bodies = computeSolarSystem(new Date("2026-12-31T18:00:00Z"), CITY_PRESETS[0]);
    expect(bodies).toHaveLength(9);
    const moon = bodies.find((b) => b.id === "moon")!;
    expect(moon.illuminationPct).toBeGreaterThanOrEqual(0);
    expect(moon.illuminationPct).toBeLessThanOrEqual(100);
    expect(moonPhaseLabel(0)).toBe("New Moon");
    expect(moonPhaseLabel(180)).toBe("Full Moon");
  });

  it("detects Geminids near Dec 14 and computes 24h visibility curve", () => {
    const showers = activeMeteorShowers(new Date("2026-12-14T20:00:00Z"));
    expect(showers.some((s) => s.id === "geminids")).toBe(true);
    expect(DEEP_SKY_OBJECTS.length).toBeGreaterThanOrEqual(16);

    const curve = computeVisibilityCurve(5.55, -1.0, new Date("2026-12-31T12:00:00Z"), CITY_PRESETS[0]);
    expect(curve.samples.length).toBe(49);
    expect(curve.peakAltDeg).toBeGreaterThan(50);

    const tonight = buildTonightReport(new Date("2026-12-31T16:30:00Z"), CITY_PRESETS[0]);
    expect(tonight.highlights.length).toBeGreaterThan(0);
  });
});
