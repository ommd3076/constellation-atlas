import rawCatalog from "../../data/constellations.json";
import type { IauConstellation } from "../types/astro";

export const IAU_CONSTELLATIONS: IauConstellation[] = rawCatalog.constellations as IauConstellation[];

export const IAU_BY_ABBR = new Map<string, IauConstellation>(
  IAU_CONSTELLATIONS.map((c) => [c.abbr, c])
);

export const IAU_SOURCE_META = {
  source: rawCatalog.source,
  standard: rawCatalog.standard,
  total: rawCatalog.total_constellations,
};
