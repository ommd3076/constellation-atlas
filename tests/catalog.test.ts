import { describe, expect, it } from "vitest";
import { CONSTELLATION_FIGURES } from "../src/data/figures";
import { IAU_BY_ABBR, IAU_CONSTELLATIONS } from "../src/data/iau";
import { GUIDED_LESSONS } from "../src/data/lessons";
import { STAR_BY_ID, STAR_CATALOG } from "../src/data/stars";

describe("IAU catalog and figure integrity", () => {
  it("contains all 88 official IAU constellations with unique abbreviations", () => {
    expect(IAU_CONSTELLATIONS).toHaveLength(88);
    expect(IAU_BY_ABBR.size).toBe(88);
  });

  it("validates every plotted figure references valid IAU codes and existing stars", () => {
    for (const fig of CONSTELLATION_FIGURES) {
      expect(IAU_BY_ABBR.has(fig.abbr)).toBe(true);
      expect(fig.segments.length).toBeGreaterThan(0);
      for (const [a, b] of fig.segments) {
        expect(STAR_BY_ID.has(a)).toBe(true);
        expect(STAR_BY_ID.has(b)).toBe(true);
      }
    }
  });

  it("validates bright star catalog coordinates stay within astronomical bounds", () => {
    for (const star of STAR_CATALOG) {
      expect(star.raHours).toBeGreaterThanOrEqual(0);
      expect(star.raHours).toBeLessThan(24);
      expect(star.decDeg).toBeGreaterThanOrEqual(-90);
      expect(star.decDeg).toBeLessThanOrEqual(90);
      expect(star.distanceLy).toBeGreaterThan(0);
    }
  });

  it("validates guided lessons target real plotted constellations", () => {
    expect(GUIDED_LESSONS.length).toBeGreaterThanOrEqual(4);
    for (const lesson of GUIDED_LESSONS) {
      expect(IAU_BY_ABBR.has(lesson.focusAbbr)).toBe(true);
    }
  });
});
