import type { StarRecord } from "../types/astro";

export const EXTRA_STARS: StarRecord[] = [
  // Draco
  { id: "eltanin", name: "Eltanin", bayer: "γ Dra", constellation: "Dra", raHours: 17.9434, decDeg: 51.4889, vmag: 2.23, spectral: "K", distanceLy: 154 },
  { id: "rastaban", name: "Rastaban", bayer: "β Dra", constellation: "Dra", raHours: 17.5072, decDeg: 52.3014, vmag: 2.79, spectral: "G", distanceLy: 380 },
  { id: "thuban", name: "Thuban", bayer: "α Dra", constellation: "Dra", raHours: 14.0731, decDeg: 64.3758, vmag: 3.65, spectral: "A", distanceLy: 303, note: "Pole star during the construction of the Great Pyramid of Giza (~2700 BCE)." },
  { id: "athebyne", name: "Athebyne", bayer: "η Dra", constellation: "Dra", raHours: 16.3993, decDeg: 61.5142, vmag: 2.74, spectral: "G", distanceLy: 92 },
  { id: "kuma", name: "Kuma", bayer: "ν Dra", constellation: "Dra", raHours: 17.537, decDeg: 55.172, vmag: 4.1, spectral: "A", distanceLy: 99 },
  // Cepheus
  { id: "alderamin", name: "Alderamin", bayer: "α Cep", constellation: "Cep", raHours: 21.3096, decDeg: 62.5856, vmag: 2.45, spectral: "A", distanceLy: 49 },
  { id: "alfirk", name: "Alfirk", bayer: "β Cep", constellation: "Cep", raHours: 21.4777, decDeg: 70.5607, vmag: 3.23, spectral: "B", distanceLy: 690 },
  { id: "errai", name: "Errai", bayer: "γ Cep", constellation: "Cep", raHours: 23.6556, decDeg: 77.6323, vmag: 3.21, spectral: "K", distanceLy: 45 },
  { id: "zeta_cep", name: "Zeta Cephei", bayer: "ζ Cep", constellation: "Cep", raHours: 22.1811, decDeg: 58.2013, vmag: 3.35, spectral: "K", distanceLy: 840 },
  // Corona Borealis
  { id: "alphecca", name: "Alphecca", bayer: "α CrB", constellation: "CrB", raHours: 15.5781, decDeg: 26.7147, vmag: 2.22, spectral: "A", distanceLy: 75 },
  { id: "nusakan", name: "Nusakan", bayer: "β CrB", constellation: "CrB", raHours: 15.4637, decDeg: 29.1057, vmag: 3.68, spectral: "F", distanceLy: 112 },
  { id: "gamma_crb", name: "Gamma CrB", bayer: "γ CrB", constellation: "CrB", raHours: 15.7125, decDeg: 26.2956, vmag: 3.84, spectral: "A", distanceLy: 170 },
  { id: "delta_crb", name: "Delta CrB", bayer: "δ CrB", constellation: "CrB", raHours: 15.826, decDeg: 26.0684, vmag: 4.6, spectral: "G", distanceLy: 165 },
  // Corvus
  { id: "gienah_crv", name: "Gienah", bayer: "γ Crv", constellation: "Crv", raHours: 12.2634, decDeg: -17.5419, vmag: 2.59, spectral: "B", distanceLy: 154 },
  { id: "kraz", name: "Kraz", bayer: "β Crv", constellation: "Crv", raHours: 12.5729, decDeg: -23.3968, vmag: 2.65, spectral: "G", distanceLy: 146 },
  { id: "algorab", name: "Algorab", bayer: "δ Crv", constellation: "Crv", raHours: 12.4977, decDeg: -16.5154, vmag: 2.95, spectral: "A", distanceLy: 87 },
  { id: "minkar", name: "Minkar", bayer: "ε Crv", constellation: "Crv", raHours: 12.1686, decDeg: -22.6198, vmag: 3.0, spectral: "K", distanceLy: 318 },
  // Delphinus
  { id: "rotanev", name: "Rotanev", bayer: "β Del", constellation: "Del", raHours: 20.6256, decDeg: 14.5951, vmag: 3.63, spectral: "F", distanceLy: 101 },
  { id: "sualocin", name: "Sualocin", bayer: "α Del", constellation: "Del", raHours: 20.6606, decDeg: 15.9121, vmag: 3.77, spectral: "B", distanceLy: 254 },
  { id: "gamma_del", name: "Gamma Del", bayer: "γ Del", constellation: "Del", raHours: 20.777, decDeg: 16.124, vmag: 3.87, spectral: "K", distanceLy: 101 },
  { id: "delta_del", name: "Delta Del", bayer: "δ Del", constellation: "Del", raHours: 20.724, decDeg: 15.074, vmag: 4.43, spectral: "A", distanceLy: 203 },
  // Libra
  { id: "zubeneschamali", name: "Zubeneschamali", bayer: "β Lib", constellation: "Lib", raHours: 15.2834, decDeg: -9.3829, vmag: 2.61, spectral: "B", distanceLy: 185 },
  { id: "zubenelgenubi", name: "Zubenelgenubi", bayer: "α Lib", constellation: "Lib", raHours: 14.848, decDeg: -16.0418, vmag: 2.75, spectral: "A", distanceLy: 77 },
  { id: "brachium", name: "Brachium", bayer: "σ Lib", constellation: "Lib", raHours: 15.068, decDeg: -25.282, vmag: 3.21, spectral: "M", distanceLy: 288 },
  // Aries
  { id: "hamal", name: "Hamal", bayer: "α Ari", constellation: "Ari", raHours: 2.1196, decDeg: 23.4624, vmag: 2.0, spectral: "K", distanceLy: 66 },
  { id: "sheratan", name: "Sheratan", bayer: "β Ari", constellation: "Ari", raHours: 1.9107, decDeg: 20.808, vmag: 2.64, spectral: "A", distanceLy: 60 },
  { id: "mesarthim", name: "Mesarthim", bayer: "γ Ari", constellation: "Ari", raHours: 1.892, decDeg: 19.294, vmag: 3.88, spectral: "A", distanceLy: 164 },
  // Triangulum
  { id: "mothallah", name: "Mothallah", bayer: "α Tri", constellation: "Tri", raHours: 1.8848, decDeg: 29.5788, vmag: 3.41, spectral: "F", distanceLy: 63 },
  { id: "beta_tri", name: "Beta Tri", bayer: "β Tri", constellation: "Tri", raHours: 2.1592, decDeg: 34.9873, vmag: 3.0, spectral: "A", distanceLy: 127 },
  { id: "gamma_tri", name: "Gamma Tri", bayer: "γ Tri", constellation: "Tri", raHours: 2.2896, decDeg: 33.8472, vmag: 4.01, spectral: "A", distanceLy: 112 },
  // Capricornus
  { id: "deneb_algedi", name: "Deneb Algedi", bayer: "δ Cap", constellation: "Cap", raHours: 21.784, decDeg: -16.1273, vmag: 2.85, spectral: "A", distanceLy: 39 },
  { id: "dabih", name: "Dabih", bayer: "β Cap", constellation: "Cap", raHours: 20.3502, decDeg: -14.7815, vmag: 3.05, spectral: "F", distanceLy: 328 },
  { id: "algedi", name: "Algedi", bayer: "α Cap", constellation: "Cap", raHours: 20.301, decDeg: -12.5449, vmag: 3.57, spectral: "G", distanceLy: 109 },
  // Hercules
  { id: "kornephoros", name: "Kornephoros", bayer: "β Her", constellation: "Her", raHours: 16.5037, decDeg: 21.4896, vmag: 2.77, spectral: "G", distanceLy: 139 },
  { id: "zeta_her", name: "Zeta Her", bayer: "ζ Her", constellation: "Her", raHours: 16.6881, decDeg: 31.6027, vmag: 2.81, spectral: "G", distanceLy: 35 },
  { id: "eta_her", name: "Eta Her", bayer: "η Her", constellation: "Her", raHours: 16.7149, decDeg: 38.9223, vmag: 3.53, spectral: "G", distanceLy: 112 },
  { id: "epsilon_her", name: "Epsilon Her", bayer: "ε Her", constellation: "Her", raHours: 17.0047, decDeg: 30.926, vmag: 3.92, spectral: "A", distanceLy: 155 },
];
