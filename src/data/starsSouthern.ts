import type { StarRecord } from "../types/astro";

export const SOUTHERN_STARS: StarRecord[] = [
  // Orion
  { id: "betelgeuse", name: "Betelgeuse", bayer: "α Ori", constellation: "Ori", raHours: 5.9195, decDeg: 7.4071, vmag: 0.5, spectral: "M", distanceLy: 548, note: "Red supergiant forming Orion's eastern shoulder." },
  { id: "rigel", name: "Rigel", bayer: "β Ori", constellation: "Ori", raHours: 5.2423, decDeg: -8.2016, vmag: 0.13, spectral: "B", distanceLy: 863, note: "Blue supergiant marking Orion's foot." },
  { id: "bellatrix", name: "Bellatrix", bayer: "γ Ori", constellation: "Ori", raHours: 5.4189, decDeg: 6.3497, vmag: 1.64, spectral: "B", distanceLy: 250 },
  { id: "mintaka", name: "Mintaka", bayer: "δ Ori", constellation: "Ori", raHours: 5.5334, decDeg: -0.2991, vmag: 2.23, spectral: "O", distanceLy: 1200, note: "Westernmost star of Orion's Belt, nearly on the celestial equator." },
  { id: "alnilam", name: "Alnilam", bayer: "ε Ori", constellation: "Ori", raHours: 5.6036, decDeg: -1.2019, vmag: 1.69, spectral: "B", distanceLy: 2000 },
  { id: "alnitak", name: "Alnitak", bayer: "ζ Ori", constellation: "Ori", raHours: 5.6793, decDeg: -1.9426, vmag: 1.77, spectral: "O", distanceLy: 1260 },
  { id: "saiph", name: "Saiph", bayer: "κ Ori", constellation: "Ori", raHours: 5.7959, decDeg: -9.6696, vmag: 2.09, spectral: "B", distanceLy: 650 },
  // Canis Major
  { id: "sirius", name: "Sirius", bayer: "α CMa", constellation: "CMa", raHours: 6.7525, decDeg: -16.7161, vmag: -1.46, spectral: "A", distanceLy: 8.6, note: "Brightest star in Earth's night sky." },
  { id: "adhara", name: "Adhara", bayer: "ε CMa", constellation: "CMa", raHours: 6.9771, decDeg: -28.9721, vmag: 1.5, spectral: "B", distanceLy: 430 },
  { id: "wezen", name: "Wezen", bayer: "δ CMa", constellation: "CMa", raHours: 7.1399, decDeg: -26.3932, vmag: 1.84, spectral: "F", distanceLy: 1600 },
  { id: "mirzam", name: "Mirzam", bayer: "β CMa", constellation: "CMa", raHours: 6.3783, decDeg: -17.9559, vmag: 1.98, spectral: "B", distanceLy: 500 },
  { id: "aludra", name: "Aludra", bayer: "η CMa", constellation: "CMa", raHours: 7.4016, decDeg: -29.3031, vmag: 2.45, spectral: "B", distanceLy: 2000 },
  // Canis Minor
  { id: "procyon", name: "Procyon", bayer: "α CMi", constellation: "CMi", raHours: 7.655, decDeg: 5.225, vmag: 0.34, spectral: "F", distanceLy: 11.5 },
  { id: "gomeisa", name: "Gomeisa", bayer: "β CMi", constellation: "CMi", raHours: 7.4525, decDeg: 8.2893, vmag: 2.9, spectral: "B", distanceLy: 162 },
  // Crux (Southern Cross)
  { id: "acrux", name: "Acrux", bayer: "α Cru", constellation: "Cru", raHours: 12.4433, decDeg: -63.0991, vmag: 0.76, spectral: "B", distanceLy: 321, note: "Southernmost bright star in the Southern Cross." },
  { id: "mimosa", name: "Mimosa", bayer: "β Cru", constellation: "Cru", raHours: 12.7953, decDeg: -59.6888, vmag: 1.25, spectral: "B", distanceLy: 280 },
  { id: "gacrux", name: "Gacrux", bayer: "γ Cru", constellation: "Cru", raHours: 12.5194, decDeg: -57.1132, vmag: 1.63, spectral: "M", distanceLy: 89 },
  { id: "imai", name: "Imai", bayer: "δ Cru", constellation: "Cru", raHours: 12.2524, decDeg: -58.7489, vmag: 2.75, spectral: "B", distanceLy: 345 },
  // Centaurus
  { id: "rigil_kent", name: "Rigil Kentaurus", bayer: "α Cen", constellation: "Cen", raHours: 14.6601, decDeg: -60.834, vmag: -0.01, spectral: "G", distanceLy: 4.37, note: "Closest naked-eye star system to the Sun." },
  { id: "hadar", name: "Hadar", bayer: "β Cen", constellation: "Cen", raHours: 14.0637, decDeg: -60.373, vmag: 0.61, spectral: "B", distanceLy: 390 },
  { id: "menkent", name: "Menkent", bayer: "θ Cen", constellation: "Cen", raHours: 14.1114, decDeg: -36.37, vmag: 2.06, spectral: "K", distanceLy: 59 },
  { id: "muhlifain", name: "Muhlifain", bayer: "γ Cen", constellation: "Cen", raHours: 12.6919, decDeg: -48.9599, vmag: 2.17, spectral: "A", distanceLy: 130 },
  // Scorpius
  { id: "antares", name: "Antares", bayer: "α Sco", constellation: "Sco", raHours: 16.4901, decDeg: -26.432, vmag: 0.96, spectral: "M", distanceLy: 550, note: "Red supergiant heart of the Scorpion." },
  { id: "shaula", name: "Shaula", bayer: "λ Sco", constellation: "Sco", raHours: 17.5601, decDeg: -37.1038, vmag: 1.62, spectral: "B", distanceLy: 570 },
  { id: "sargas", name: "Sargas", bayer: "θ Sco", constellation: "Sco", raHours: 17.622, decDeg: -42.9978, vmag: 1.87, spectral: "F", distanceLy: 300 },
  { id: "dschubba", name: "Dschubba", bayer: "δ Sco", constellation: "Sco", raHours: 16.0056, decDeg: -22.6217, vmag: 2.32, spectral: "B", distanceLy: 491 },
  { id: "acrab", name: "Acrab", bayer: "β Sco", constellation: "Sco", raHours: 16.0906, decDeg: -19.8055, vmag: 2.62, spectral: "B", distanceLy: 404 },
  { id: "larawag", name: "Larawag", bayer: "ε Sco", constellation: "Sco", raHours: 16.8361, decDeg: -34.2932, vmag: 2.29, spectral: "K", distanceLy: 64 },
  // Virgo
  { id: "spica", name: "Spica", bayer: "α Vir", constellation: "Vir", raHours: 13.4199, decDeg: -11.1613, vmag: 0.97, spectral: "B", distanceLy: 250 },
  { id: "porrima", name: "Porrima", bayer: "γ Vir", constellation: "Vir", raHours: 12.6943, decDeg: -1.4494, vmag: 2.74, spectral: "F", distanceLy: 38 },
  { id: "vindemiatrix", name: "Vindemiatrix", bayer: "ε Vir", constellation: "Vir", raHours: 13.0363, decDeg: 10.9591, vmag: 2.83, spectral: "G", distanceLy: 110 },
  // Carina
  { id: "canopus", name: "Canopus", bayer: "α Car", constellation: "Car", raHours: 6.3992, decDeg: -52.6957, vmag: -0.74, spectral: "A", distanceLy: 310, note: "Second brightest star in the night sky." },
  { id: "miaplacidus", name: "Miaplacidus", bayer: "β Car", constellation: "Car", raHours: 9.22, decDeg: -69.7172, vmag: 1.69, spectral: "A", distanceLy: 113 },
  { id: "avior", name: "Avior", bayer: "ε Car", constellation: "Car", raHours: 8.3752, decDeg: -59.5095, vmag: 1.86, spectral: "K", distanceLy: 630 },
  // Sagittarius (Teapot)
  { id: "kaus_australis", name: "Kaus Australis", bayer: "ε Sgr", constellation: "Sgr", raHours: 18.4029, decDeg: -34.3846, vmag: 1.85, spectral: "B", distanceLy: 143 },
  { id: "nunki", name: "Nunki", bayer: "σ Sgr", constellation: "Sgr", raHours: 18.9211, decDeg: -26.2967, vmag: 2.05, spectral: "B", distanceLy: 228 },
  { id: "ascella", name: "Ascella", bayer: "ζ Sgr", constellation: "Sgr", raHours: 19.0435, decDeg: -29.88, vmag: 2.59, spectral: "A", distanceLy: 89 },
  { id: "kaus_media", name: "Kaus Media", bayer: "δ Sgr", constellation: "Sgr", raHours: 18.3499, decDeg: -29.8281, vmag: 2.7, spectral: "K", distanceLy: 306 },
  { id: "kaus_borealis", name: "Kaus Borealis", bayer: "λ Sgr", constellation: "Sgr", raHours: 18.4663, decDeg: -25.4217, vmag: 2.82, spectral: "K", distanceLy: 78 },
  // Standalone bright Southern markers
  { id: "achernar", name: "Achernar", bayer: "α Eri", constellation: "Eri", raHours: 1.6286, decDeg: -57.2368, vmag: 0.46, spectral: "B", distanceLy: 139 },
  { id: "fomalhaut", name: "Fomalhaut", bayer: "α PsA", constellation: "PsA", raHours: 22.9608, decDeg: -29.6222, vmag: 1.16, spectral: "A", distanceLy: 25 },
];
