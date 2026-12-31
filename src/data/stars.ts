import { EXTRA_STARS } from "./starsExtra";
import { NORTHERN_STARS } from "./starsNorthern";
import { SOUTHERN_STARS } from "./starsSouthern";
import type { StarRecord } from "../types/astro";

export const STAR_CATALOG: StarRecord[] = [
  ...NORTHERN_STARS,
  ...SOUTHERN_STARS,
  ...EXTRA_STARS,
];

export const STAR_BY_ID = new Map<string, StarRecord>(
  STAR_CATALOG.map((star) => [star.id, star])
);

export function starsInConstellation(abbr: string): StarRecord[] {
  return STAR_CATALOG.filter((s) => s.constellation === abbr).sort((a, b) => a.vmag - b.vmag);
}
