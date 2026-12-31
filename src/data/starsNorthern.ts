import type { StarRecord } from "../types/astro";

export const NORTHERN_STARS: StarRecord[] = [
  // Ursa Minor
  { id: "polaris", name: "Polaris", bayer: "α UMi", constellation: "UMi", raHours: 2.5303, decDeg: 89.2641, vmag: 1.98, spectral: "F", distanceLy: 433, note: "Yellow supergiant within 1° of the north celestial pole." },
  { id: "kochab", name: "Kochab", bayer: "β UMi", constellation: "UMi", raHours: 14.8451, decDeg: 74.1555, vmag: 2.08, spectral: "K", distanceLy: 131 },
  { id: "pherkad", name: "Pherkad", bayer: "γ UMi", constellation: "UMi", raHours: 15.3455, decDeg: 71.834, vmag: 3.0, spectral: "A", distanceLy: 487 },
  { id: "yildun", name: "Yildun", bayer: "δ UMi", constellation: "UMi", raHours: 17.5369, decDeg: 86.5864, vmag: 4.35, spectral: "A", distanceLy: 172 },
  // Ursa Major (Big Dipper)
  { id: "dubhe", name: "Dubhe", bayer: "α UMa", constellation: "UMa", raHours: 11.0621, decDeg: 61.751, vmag: 1.79, spectral: "K", distanceLy: 123, note: "Pointer star toward Polaris." },
  { id: "merak", name: "Merak", bayer: "β UMa", constellation: "UMa", raHours: 11.0307, decDeg: 56.3824, vmag: 2.37, spectral: "A", distanceLy: 79 },
  { id: "phecda", name: "Phecda", bayer: "γ UMa", constellation: "UMa", raHours: 11.8972, decDeg: 53.6948, vmag: 2.44, spectral: "A", distanceLy: 83 },
  { id: "megrez", name: "Megrez", bayer: "δ UMa", constellation: "UMa", raHours: 12.257, decDeg: 57.0326, vmag: 3.31, spectral: "A", distanceLy: 81 },
  { id: "alioth", name: "Alioth", bayer: "ε UMa", constellation: "UMa", raHours: 12.9005, decDeg: 55.9598, vmag: 1.77, spectral: "A", distanceLy: 83 },
  { id: "mizar", name: "Mizar", bayer: "ζ UMa", constellation: "UMa", raHours: 13.3987, decDeg: 54.9254, vmag: 2.04, spectral: "A", distanceLy: 83, note: "Famous optical double with Alcor." },
  { id: "alkaid", name: "Alkaid", bayer: "η UMa", constellation: "UMa", raHours: 13.7923, decDeg: 49.3133, vmag: 1.86, spectral: "B", distanceLy: 104 },
  // Cassiopeia
  { id: "caph", name: "Caph", bayer: "β Cas", constellation: "Cas", raHours: 0.1529, decDeg: 59.1498, vmag: 2.27, spectral: "F", distanceLy: 55 },
  { id: "schedar", name: "Schedar", bayer: "α Cas", constellation: "Cas", raHours: 0.6751, decDeg: 56.5373, vmag: 2.23, spectral: "K", distanceLy: 228 },
  { id: "gamma_cas", name: "Gamma Cas", bayer: "γ Cas", constellation: "Cas", raHours: 0.9451, decDeg: 60.7167, vmag: 2.47, spectral: "B", distanceLy: 550 },
  { id: "ruchbah", name: "Ruchbah", bayer: "δ Cas", constellation: "Cas", raHours: 1.4303, decDeg: 60.2353, vmag: 2.68, spectral: "A", distanceLy: 99 },
  { id: "segin", name: "Segin", bayer: "ε Cas", constellation: "Cas", raHours: 1.9066, decDeg: 63.6701, vmag: 3.38, spectral: "B", distanceLy: 410 },
  // Cygnus
  { id: "deneb", name: "Deneb", bayer: "α Cyg", constellation: "Cyg", raHours: 20.6905, decDeg: 45.2803, vmag: 1.25, spectral: "A", distanceLy: 2615, note: "Extremely luminous blue-white supergiant." },
  { id: "sadr", name: "Sadr", bayer: "γ Cyg", constellation: "Cyg", raHours: 20.3705, decDeg: 40.2567, vmag: 2.2, spectral: "F", distanceLy: 1800 },
  { id: "albireo", name: "Albireo", bayer: "β Cyg", constellation: "Cyg", raHours: 19.512, decDeg: 27.9597, vmag: 3.08, spectral: "K", distanceLy: 430 },
  { id: "gienah_cyg", name: "Gienah", bayer: "ε Cyg", constellation: "Cyg", raHours: 20.7702, decDeg: 33.9703, vmag: 2.46, spectral: "K", distanceLy: 73 },
  { id: "fawaris", name: "Fawaris", bayer: "δ Cyg", constellation: "Cyg", raHours: 19.7496, decDeg: 45.1308, vmag: 2.87, spectral: "B", distanceLy: 165 },
  // Lyra
  { id: "vega", name: "Vega", bayer: "α Lyr", constellation: "Lyr", raHours: 18.6156, decDeg: 38.7837, vmag: 0.03, spectral: "A", distanceLy: 25, note: "Zero-point photometric reference star." },
  { id: "sheliak", name: "Sheliak", bayer: "β Lyr", constellation: "Lyr", raHours: 18.8347, decDeg: 33.3627, vmag: 3.52, spectral: "B", distanceLy: 960 },
  { id: "sulafat", name: "Sulafat", bayer: "γ Lyr", constellation: "Lyr", raHours: 18.9822, decDeg: 32.6896, vmag: 3.24, spectral: "B", distanceLy: 620 },
  { id: "delta2_lyr", name: "Delta2 Lyr", bayer: "δ2 Lyr", constellation: "Lyr", raHours: 18.9084, decDeg: 36.8986, vmag: 4.3, spectral: "M", distanceLy: 740 },
  // Aquila
  { id: "altair", name: "Altair", bayer: "α Aql", constellation: "Aql", raHours: 19.8464, decDeg: 8.8683, vmag: 0.76, spectral: "A", distanceLy: 17, note: "Rapidly rotating vertex of the Summer Triangle." },
  { id: "tarazed", name: "Tarazed", bayer: "γ Aql", constellation: "Aql", raHours: 19.771, decDeg: 10.6133, vmag: 2.72, spectral: "K", distanceLy: 395 },
  { id: "alshain", name: "Alshain", bayer: "β Aql", constellation: "Aql", raHours: 19.9219, decDeg: 6.4068, vmag: 3.71, spectral: "G", distanceLy: 45 },
  { id: "deneb_el_okab", name: "Okab", bayer: "ζ Aql", constellation: "Aql", raHours: 19.0902, decDeg: 13.8635, vmag: 2.99, spectral: "A", distanceLy: 83 },
  // Bootes
  { id: "arcturus", name: "Arcturus", bayer: "α Boo", constellation: "Boo", raHours: 14.261, decDeg: 19.1824, vmag: -0.05, spectral: "K", distanceLy: 37, note: "Brightest star in the northern celestial hemisphere." },
  { id: "izar", name: "Izar", bayer: "ε Boo", constellation: "Boo", raHours: 14.7498, decDeg: 27.0742, vmag: 2.37, spectral: "K", distanceLy: 203 },
  { id: "muphrid", name: "Muphrid", bayer: "η Boo", constellation: "Boo", raHours: 13.9114, decDeg: 18.3977, vmag: 2.68, spectral: "G", distanceLy: 37 },
  { id: "seginus", name: "Seginus", bayer: "γ Boo", constellation: "Boo", raHours: 14.5346, decDeg: 38.3083, vmag: 3.03, spectral: "A", distanceLy: 87 },
  { id: "nekkar", name: "Nekkar", bayer: "β Boo", constellation: "Boo", raHours: 15.0323, decDeg: 40.3906, vmag: 3.49, spectral: "G", distanceLy: 225 },
  // Pegasus
  { id: "markab", name: "Markab", bayer: "α Peg", constellation: "Peg", raHours: 23.0793, decDeg: 15.2053, vmag: 2.49, spectral: "B", distanceLy: 133 },
  { id: "scheat", name: "Scheat", bayer: "β Peg", constellation: "Peg", raHours: 23.0629, decDeg: 28.0828, vmag: 2.42, spectral: "M", distanceLy: 196 },
  { id: "algenib", name: "Algenib", bayer: "γ Peg", constellation: "Peg", raHours: 0.2206, decDeg: 15.1836, vmag: 2.84, spectral: "B", distanceLy: 390 },
  { id: "enif", name: "Enif", bayer: "ε Peg", constellation: "Peg", raHours: 21.7364, decDeg: 9.875, vmag: 2.39, spectral: "K", distanceLy: 690 },
  // Andromeda
  { id: "alpheratz", name: "Alpheratz", bayer: "α And", constellation: "And", raHours: 0.1398, decDeg: 29.0904, vmag: 2.06, spectral: "B", distanceLy: 97 },
  { id: "mirach", name: "Mirach", bayer: "β And", constellation: "And", raHours: 1.1622, decDeg: 35.6206, vmag: 2.05, spectral: "M", distanceLy: 197 },
  { id: "almach", name: "Almach", bayer: "γ And", constellation: "And", raHours: 2.065, decDeg: 42.3297, vmag: 2.26, spectral: "K", distanceLy: 355 },
  // Auriga
  { id: "capella", name: "Capella", bayer: "α Aur", constellation: "Aur", raHours: 5.2782, decDeg: 45.998, vmag: 0.08, spectral: "G", distanceLy: 43 },
  { id: "menkalinan", name: "Menkalinan", bayer: "β Aur", constellation: "Aur", raHours: 5.9921, decDeg: 44.9474, vmag: 1.9, spectral: "A", distanceLy: 81 },
  { id: "mahasim", name: "Mahasim", bayer: "θ Aur", constellation: "Aur", raHours: 5.9955, decDeg: 37.2126, vmag: 2.65, spectral: "A", distanceLy: 166 },
  { id: "hassaleh", name: "Hassaleh", bayer: "ι Aur", constellation: "Aur", raHours: 4.95, decDeg: 33.1661, vmag: 2.69, spectral: "K", distanceLy: 512 },
  // Perseus
  { id: "mirfak", name: "Mirfak", bayer: "α Per", constellation: "Per", raHours: 3.4054, decDeg: 49.8612, vmag: 1.79, spectral: "F", distanceLy: 510 },
  { id: "algol", name: "Algol", bayer: "β Per", constellation: "Per", raHours: 3.1361, decDeg: 40.9556, vmag: 2.12, spectral: "B", distanceLy: 90, note: "Classic eclipsing binary variable star." },
  { id: "atik", name: "Atik", bayer: "ζ Per", constellation: "Per", raHours: 3.9016, decDeg: 31.8836, vmag: 2.85, spectral: "B", distanceLy: 750 },
  // Leo
  { id: "regulus", name: "Regulus", bayer: "α Leo", constellation: "Leo", raHours: 10.1395, decDeg: 11.9672, vmag: 1.35, spectral: "B", distanceLy: 79 },
  { id: "denebola", name: "Denebola", bayer: "β Leo", constellation: "Leo", raHours: 11.8177, decDeg: 14.572, vmag: 2.14, spectral: "A", distanceLy: 36 },
  { id: "algieba", name: "Algieba", bayer: "γ Leo", constellation: "Leo", raHours: 10.3329, decDeg: 19.8415, vmag: 2.08, spectral: "K", distanceLy: 130 },
  { id: "zosma", name: "Zosma", bayer: "δ Leo", constellation: "Leo", raHours: 11.2351, decDeg: 20.5237, vmag: 2.56, spectral: "A", distanceLy: 58 },
  { id: "chertan", name: "Chertan", bayer: "θ Leo", constellation: "Leo", raHours: 11.2373, decDeg: 15.4296, vmag: 3.34, spectral: "A", distanceLy: 165 },
  // Gemini
  { id: "pollux", name: "Pollux", bayer: "β Gem", constellation: "Gem", raHours: 7.7553, decDeg: 28.0262, vmag: 1.14, spectral: "K", distanceLy: 34 },
  { id: "castor", name: "Castor", bayer: "α Gem", constellation: "Gem", raHours: 7.5767, decDeg: 31.8883, vmag: 1.58, spectral: "A", distanceLy: 51 },
  { id: "alhena", name: "Alhena", bayer: "γ Gem", constellation: "Gem", raHours: 6.6285, decDeg: 16.3993, vmag: 1.93, spectral: "A", distanceLy: 109 },
  { id: "wasat", name: "Wasat", bayer: "δ Gem", constellation: "Gem", raHours: 7.3355, decDeg: 21.9823, vmag: 3.53, spectral: "F", distanceLy: 60 },
  { id: "tejat", name: "Tejat", bayer: "μ Gem", constellation: "Gem", raHours: 6.3827, decDeg: 22.5136, vmag: 2.88, spectral: "M", distanceLy: 230 },
  // Taurus
  { id: "aldebaran", name: "Aldebaran", bayer: "α Tau", constellation: "Tau", raHours: 4.5987, decDeg: 16.5093, vmag: 0.85, spectral: "K", distanceLy: 65, note: "Orange giant marking the eye of Taurus." },
  { id: "elnath", name: "Elnath", bayer: "β Tau", constellation: "Tau", raHours: 5.4382, decDeg: 28.6075, vmag: 1.65, spectral: "B", distanceLy: 134 },
  { id: "alcyone", name: "Alcyone", bayer: "η Tau", constellation: "Tau", raHours: 3.7914, decDeg: 24.1051, vmag: 2.87, spectral: "B", distanceLy: 440, note: "Brightest member of the Pleiades (M45)." },
  { id: "tianguan", name: "Tianguan", bayer: "ζ Tau", constellation: "Tau", raHours: 5.6274, decDeg: 21.1425, vmag: 3.0, spectral: "B", distanceLy: 440 },
];
