import type { SpectralClass } from "../types/astro";

export const SPECTRAL_HEX: Record<SpectralClass, string> = {
  O: "#9db8ff",
  B: "#b8d0ff",
  A: "#e6eeff",
  F: "#f8f4e8",
  G: "#fff0c4",
  K: "#ffd099",
  M: "#ffaa78",
};

export function spectralColor(cls: SpectralClass): string {
  return SPECTRAL_HEX[cls];
}

export function magnitudeToSize(vmag: number): number {
  // Brighter stars (lower or negative magnitude) produce larger visual point sprites.
  const normalized = Math.max(0, 6.2 - vmag);
  return 2.6 + normalized * 2.15;
}
