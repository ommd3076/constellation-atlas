export interface AsterismSpec {
  id: string;
  name: string;
  season: string;
  color: string;
  segments: [string, string][];
  description: string;
}

export const ASTERISMS: AsterismSpec[] = [
  {
    id: "summer-triangle",
    name: "Summer Triangle",
    season: "Summer",
    color: "#67D2E4",
    segments: [["vega", "deneb"], ["deneb", "altair"], ["altair", "vega"]],
    description: "Vast luminous triangle linking Vega (Lyra), Deneb (Cygnus), and Altair (Aquila).",
  },
  {
    id: "winter-triangle",
    name: "Winter Triangle",
    season: "Winter",
    color: "#7DD3FC",
    segments: [["sirius", "betelgeuse"], ["betelgeuse", "procyon"], ["procyon", "sirius"]],
    description: "Near-equilateral triangle connecting Sirius, Betelgeuse, and Procyon.",
  },
  {
    id: "winter-hexagon",
    name: "Winter Hexagon",
    season: "Winter",
    color: "#93C5FD",
    segments: [
      ["sirius", "rigel"],
      ["rigel", "aldebaran"],
      ["aldebaran", "capella"],
      ["capella", "pollux"],
      ["pollux", "procyon"],
      ["procyon", "sirius"],
    ],
    description: "Six first-magnitude winter stars encircling Betelgeuse.",
  },
  {
    id: "spring-diamond",
    name: "Spring Diamond",
    season: "Spring",
    color: "#A7F3D0",
    segments: [["arcturus", "spica"], ["spica", "denebola"], ["denebola", "arcturus"]],
    description: "Great Virgo–Bootes–Leo spring navigation triangle.",
  },
  {
    id: "southern-pointers",
    name: "Southern Pointers",
    season: "Autumn",
    color: "#FCD34D",
    segments: [["rigil_kent", "hadar"], ["hadar", "gacrux"]],
    description: "Alpha and Beta Centauri lead directly into the Southern Cross (Crux).",
  },
  {
    id: "polaris-pointer-line",
    name: "Dipper Pointer Line",
    season: "Circumpolar",
    color: "#E4B65E",
    segments: [["merak", "dubhe"], ["dubhe", "polaris"]],
    description: "Extend the outer bowl of the Big Dipper 5× to locate Polaris.",
  },
];
