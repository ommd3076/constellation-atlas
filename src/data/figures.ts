import { EXTRA_FIGURES } from "./figuresExtra";
import { NORTHERN_FIGURES } from "./figuresNorth";
import { SOUTHERN_FIGURES } from "./figuresSouth";
import type { ConstellationFigure } from "../types/astro";

export const CONSTELLATION_FIGURES: ConstellationFigure[] = [
  ...NORTHERN_FIGURES,
  ...SOUTHERN_FIGURES,
  ...EXTRA_FIGURES,
];

export const FIGURE_BY_ABBR = new Map<string, ConstellationFigure>(
  CONSTELLATION_FIGURES.map((fig) => [fig.abbr, fig])
);
