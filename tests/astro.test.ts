import { describe, expect, it } from "vitest";
import { CITY_PRESETS } from "../src/astro/cities";
import {
  equatorialToHorizontal,
  horizontalToCartesian,
  makeObserver,
  SKY_RADIUS,
} from "../src/astro/coordinates";
import { formatAzimuthCompass, formatDec, formatRa, skyConditionLabel } from "../src/astro/format";

describe("celestial coordinate math", () => {
  it("places Polaris near observer latitude in northern hemisphere", () => {
    const london = CITY_PRESETS.find((c) => c.id === "london")!;
    const hor = equatorialToHorizontal(2.5303, 89.2641, new Date("2026-12-31T22:00:00Z"), makeObserver(london));
    expect(hor.altDeg).toBeGreaterThan(49);
    expect(hor.altDeg).toBeLessThan(54);
    expect(hor.azDeg < 10 || hor.azDeg > 350).toBe(true);
  });

  it("places Crux above the horizon from Sydney and below from Reykjavik", () => {
    const date = new Date("2026-05-10T12:00:00Z");
    const sydney = CITY_PRESETS.find((c) => c.id === "sydney")!;
    const reykjavik = CITY_PRESETS.find((c) => c.id === "reykjavik")!;
    expect(equatorialToHorizontal(12.5, -59.5, date, makeObserver(sydney)).altDeg).toBeGreaterThan(30);
    expect(equatorialToHorizontal(12.5, -59.5, date, makeObserver(reykjavik)).altDeg).toBeLessThan(-20);
  });

  it("maps altitude/azimuth to sphere surface of expected radius", () => {
    const vec = horizontalToCartesian(45, 90, SKY_RADIUS);
    const len = Math.hypot(vec.x, vec.y, vec.z);
    expect(len).toBeCloseTo(SKY_RADIUS, 4);
    expect(vec.x).toBeGreaterThan(0); // East
    expect(vec.y).toBeGreaterThan(0); // Above horizon
  });

  it("formats RA, Dec, azimuth compass, and twilight state cleanly", () => {
    expect(formatRa(5.5)).toBe("05h 30m 00s");
    expect(formatRa(5.9999)).toBe("06h 00m 00s");
    expect(formatRa(23.99999)).toBe("00h 00m 00s");
    expect(formatDec(-16.75)).toBe("−16° 45′");
    expect(formatAzimuthCompass(90)).toBe("90.0° E");
    expect(formatAzimuthCompass(-90)).toBe("270.0° W");
    expect(formatAzimuthCompass(450)).toBe("90.0° E");
    expect(formatAzimuthCompass(359.99)).toBe("0.0° N");
    expect(skyConditionLabel(-22)).toBe("True Night");
    expect(skyConditionLabel(5)).toBe("Daylight");
  });
});
