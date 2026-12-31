export type SpectralClass = "O" | "B" | "A" | "F" | "G" | "K" | "M";

export interface IauConstellation {
  abbr: string;
  name: string;
  genitive: string;
  quadrant: string;
  area_sq_deg: number;
}

export interface StarRecord {
  id: string;
  name: string;
  bayer?: string;
  constellation: string; // IAU 3-letter abbr
  raHours: number; // J2000 right ascension in hours [0, 24)
  decDeg: number; // J2000 declination in degrees [-90, +90]
  vmag: number; // apparent visual magnitude
  spectral: SpectralClass;
  distanceLy: number;
  note?: string;
}

export interface ConstellationFigure {
  abbr: string;
  segments: [string, string][]; // pairs of StarRecord IDs
  centerRaHours: number;
  centerDecDeg: number;
  season: string;
  hemisphere: "North" | "Equatorial" | "South";
  summary: string;
  mythology: string;
}

export interface CityPreset {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  elevationM: number;
}

export interface HorizontalCoord {
  altDeg: number;
  azDeg: number;
}

export interface SkyLayerState {
  lines: boolean;
  labels: boolean;
  grid: boolean;
  ecliptic: boolean;
  horizon: boolean;
  milkyWay: boolean;
  reducedGraphics: boolean;
}

export interface GuidedLesson {
  id: string;
  chapter: number;
  title: string;
  focusAbbr: string;
  cityId: string;
  isoTime: string;
  summary: string;
  observationPrompt: string;
}

export interface SavedBookmark {
  kind: "constellation" | "star";
  id: string;
  label: string;
  savedAt: string;
}

export interface SelectedSkyObject {
  kind: "star" | "constellation";
  id: string;
}
