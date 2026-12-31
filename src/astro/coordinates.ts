import * as Astronomy from "astronomy-engine";
import type { CityPreset, HorizontalCoord } from "../types/astro";

export const SKY_RADIUS = 120;

export function makeObserver(city: CityPreset): Astronomy.Observer {
  return new Astronomy.Observer(city.lat, city.lon, city.elevationM);
}

/**
 * Convert J2000 Equatorial (RA in hours, Dec in degrees) to local Horizontal (Alt, Az in degrees)
 * using Astronomy Engine with configurable atmospheric refraction.
 */
export function equatorialToHorizontal(
  raHours: number,
  decDeg: number,
  date: Date,
  observer: Astronomy.Observer,
  refraction: "normal" | "none" = "normal"
): HorizontalCoord {
  const hor = Astronomy.Horizon(date, observer, raHours, decDeg, refraction);
  return {
    altDeg: hor.altitude,
    azDeg: hor.azimuth,
  };
}

/**
 * Convert Horizontal (Alt, Az in degrees) to right-handed Three.js Cartesian vector.
 * Convention: +Y is Zenith, -Z is North, +X is East, +Z is South, -X is West.
 */
export function horizontalToCartesian(
  altDeg: number,
  azDeg: number,
  radius = SKY_RADIUS
): { x: number; y: number; z: number } {
  const alt = (altDeg * Math.PI) / 180;
  const az = (azDeg * Math.PI) / 180;
  const cosAlt = Math.cos(alt);
  return {
    x: radius * cosAlt * Math.sin(az),
    y: radius * Math.sin(alt),
    z: -radius * cosAlt * Math.cos(az),
  };
}

/** Convert J2000 Equatorial directly into local Three.js sky-dome coordinates. */
export function raDecToSkyVector(
  raHours: number,
  decDeg: number,
  date: Date,
  observer: Astronomy.Observer,
  radius = SKY_RADIUS
): { x: number; y: number; z: number; altDeg: number; azDeg: number } {
  const { altDeg, azDeg } = equatorialToHorizontal(raHours, decDeg, date, observer);
  const v = horizontalToCartesian(altDeg, azDeg, radius);
  return { ...v, altDeg, azDeg };
}

/** Return Local Sidereal Time in hours [0, 24). */
export function localSiderealHours(date: Date, longitudeDeg: number): number {
  const gst = Astronomy.SiderealTime(date);
  return ((gst + longitudeDeg / 15) % 24 + 24) % 24;
}

/** Compute Sun and Moon horizontal positions for twilight/sky-brightness state. */
export function getSunAndMoonHor(date: Date, observer: Astronomy.Observer): {
  sun: HorizontalCoord;
  moon: HorizontalCoord;
} {
  const sunEq = Astronomy.Equator(Astronomy.Body.Sun, date, observer, true, true);
  const moonEq = Astronomy.Equator(Astronomy.Body.Moon, date, observer, true, true);
  return {
    sun: equatorialToHorizontal(sunEq.ra, sunEq.dec, date, observer),
    moon: equatorialToHorizontal(moonEq.ra, moonEq.dec, date, observer),
  };
}
