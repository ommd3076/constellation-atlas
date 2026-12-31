import type { CityPreset } from "../types/astro";

export const CITY_PRESETS: CityPreset[] = [
  { id: "bengaluru", name: "Bengaluru", country: "India", lat: 12.9716, lon: 77.5946, elevationM: 920 },
  { id: "mumbai", name: "Mumbai", country: "India", lat: 19.076, lon: 72.8777, elevationM: 14 },
  { id: "new-delhi", name: "New Delhi", country: "India", lat: 28.6139, lon: 77.209, elevationM: 216 },
  { id: "london", name: "London", country: "UK", lat: 51.5074, lon: -0.1278, elevationM: 11 },
  { id: "new-york", name: "New York", country: "USA", lat: 40.7128, lon: -74.006, elevationM: 10 },
  { id: "tokyo", name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503, elevationM: 40 },
  { id: "sydney", name: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093, elevationM: 19 },
  { id: "cape-town", name: "Cape Town", country: "South Africa", lat: -33.9249, lon: 18.4241, elevationM: 25 },
  { id: "reykjavik", name: "Reykjavik", country: "Iceland", lat: 64.1466, lon: -21.9426, elevationM: 15 },
];
