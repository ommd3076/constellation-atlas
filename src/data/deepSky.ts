export type DsoKind = "galaxy" | "nebula" | "cluster" | "dwarf-galaxy";

export interface DeepSkyObject {
  id: string;
  catalog: string;
  name: string;
  kind: DsoKind;
  constellation: string;
  raHours: number;
  decDeg: number;
  vmag: number;
  sizeArcmin: string;
  distanceLy: number;
  color: string;
  summary: string;
}

export const DEEP_SKY_OBJECTS: DeepSkyObject[] = [
  { id: "m31", catalog: "M31", name: "Andromeda Galaxy", kind: "galaxy", constellation: "And", raHours: 0.712, decDeg: 41.269, vmag: 3.4, sizeArcmin: "178′ × 63′", distanceLy: 2537000, color: "#FFE8C4", summary: "Nearest major spiral galaxy to the Milky Way; visible naked-eye under dark skies." },
  { id: "m42", catalog: "M42", name: "Orion Nebula", kind: "nebula", constellation: "Ori", raHours: 5.588, decDeg: -5.391, vmag: 4.0, sizeArcmin: "85′ × 60′", distanceLy: 1344, color: "#F7A8B8", summary: "Active star-forming emission nebula hanging beneath Orion's Belt." },
  { id: "m45", catalog: "M45", name: "Pleiades (Seven Sisters)", kind: "cluster", constellation: "Tau", raHours: 3.783, decDeg: 24.117, vmag: 1.6, sizeArcmin: "110′", distanceLy: 444, color: "#A9CEFF", summary: "Dazzling young open star cluster enshrouded in faint blue reflection nebulosity." },
  { id: "m1", catalog: "M1", name: "Crab Nebula", kind: "nebula", constellation: "Tau", raHours: 5.575, decDeg: 22.015, vmag: 8.4, sizeArcmin: "6′ × 4′", distanceLy: 6500, color: "#9FE3D8", summary: "Expanding supernova remnant recorded by astronomers in 1054 CE, powered by a pulsar." },
  { id: "m13", catalog: "M13", name: "Hercules Globular Cluster", kind: "cluster", constellation: "Her", raHours: 16.695, decDeg: 36.46, vmag: 5.8, sizeArcmin: "20′", distanceLy: 22200, color: "#FFF0CE", summary: "Dense ancient sphere holding roughly 300,000 stars." },
  { id: "m8", catalog: "M8", name: "Lagoon Nebula", kind: "nebula", constellation: "Sgr", raHours: 18.06, decDeg: -24.38, vmag: 6.0, sizeArcmin: "90′ × 40′", distanceLy: 4100, color: "#F59EA8", summary: "Sweeping giant interstellar cloud near the Milky Way galactic center." },
  { id: "m57", catalog: "M57", name: "Ring Nebula", kind: "nebula", constellation: "Lyr", raHours: 18.893, decDeg: 33.029, vmag: 8.8, sizeArcmin: "1.4′", distanceLy: 2570, color: "#8EE8DA", summary: "Glowing ionized gas shell shed by a dying Sun-like star in Lyra." },
  { id: "m51", catalog: "M51", name: "Whirlpool Galaxy", kind: "galaxy", constellation: "CVn", raHours: 13.498, decDeg: 47.195, vmag: 8.4, sizeArcmin: "11′ × 7′", distanceLy: 23500000, color: "#DCE6FF", summary: "Classic face-on grand-design spiral interacting with companion NGC 5195." },
  { id: "m81", catalog: "M81", name: "Bode's Galaxy", kind: "galaxy", constellation: "UMa", raHours: 9.926, decDeg: 69.065, vmag: 6.9, sizeArcmin: "27′ × 14′", distanceLy: 11800000, color: "#F9E7C2", summary: "Bright northern spiral pairing beautifully in wide-field views with starburst galaxy M82." },
  { id: "m104", catalog: "M104", name: "Sombrero Galaxy", kind: "galaxy", constellation: "Vir", raHours: 12.667, decDeg: -11.623, vmag: 8.0, sizeArcmin: "9′ × 4′", distanceLy: 31000000, color: "#F5E2B8", summary: "Edge-on lenticular/spiral galaxy bisected by a crisp dark dust lane." },
  { id: "ngc5139", catalog: "NGC 5139", name: "Omega Centauri", kind: "cluster", constellation: "Cen", raHours: 13.447, decDeg: -47.479, vmag: 3.9, sizeArcmin: "55′", distanceLy: 17090, color: "#FFEFC7", summary: "Largest globular cluster in the Milky Way with ~10 million stars." },
  { id: "lmc", catalog: "LMC", name: "Large Magellanic Cloud", kind: "dwarf-galaxy", constellation: "Dor", raHours: 5.393, decDeg: -69.756, vmag: 0.9, sizeArcmin: "645′ × 550′", distanceLy: 163000, color: "#DCE6FF", summary: "Bright southern satellite galaxy containing the vast Tarantula Nebula." },
  { id: "smc", catalog: "SMC", name: "Small Magellanic Cloud", kind: "dwarf-galaxy", constellation: "Tuc", raHours: 0.878, decDeg: -72.829, vmag: 2.7, sizeArcmin: "320′ × 185′", distanceLy: 200000, color: "#D6E3FF", summary: "Dwarf irregular companion galaxy shimmering near the south celestial pole." },
  { id: "ngc3372", catalog: "NGC 3372", name: "Carina Nebula", kind: "nebula", constellation: "Car", raHours: 10.751, decDeg: -59.867, vmag: 1.0, sizeArcmin: "120′ × 120′", distanceLy: 8500, color: "#F4A2B2", summary: "Immense southern emission nebula dwarfing Orion Nebula and housing hypergiant Eta Carinae." },
  { id: "m44", catalog: "M44", name: "Beehive Cluster", kind: "cluster", constellation: "Cnc", raHours: 8.668, decDeg: 19.667, vmag: 3.7, sizeArcmin: "95′", distanceLy: 577, color: "#E6EEFF", summary: "Ancient open cluster visible as a hazy jewel in dark skies between Leo and Gemini." },
  { id: "ngc869", catalog: "NGC 869", name: "Double Cluster", kind: "cluster", constellation: "Per", raHours: 2.317, decDeg: 57.133, vmag: 3.7, sizeArcmin: "60′", distanceLy: 7500, color: "#C5D9FF", summary: "Twin young supergiant clusters glittering in Perseus along the Milky Way." },
];

export const DSO_BY_ID = new Map(DEEP_SKY_OBJECTS.map((d) => [d.id, d]));
