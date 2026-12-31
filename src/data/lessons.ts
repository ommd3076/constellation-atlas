import type { GuidedLesson } from "../types/astro";

export const GUIDED_LESSONS: GuidedLesson[] = [
  {
    id: "orion-equator",
    chapter: 1,
    title: "Orion & the Winter Triangle",
    focusAbbr: "Ori",
    cityId: "bengaluru",
    isoTime: "2026-12-31T16:30:00Z",
    summary: "From Bengaluru after sunset, Orion rises cleanly in the east with its three-star Belt straddling the celestial equator.",
    observationPrompt: "Trace the Belt downward to Sirius (Canis Major) and left to Procyon (Canis Minor) to spot the equilateral Winter Triangle.",
  },
  {
    id: "polaris-pointer",
    chapter: 2,
    title: "Finding North with Ursa Major",
    focusAbbr: "UMa",
    cityId: "london",
    isoTime: "2026-04-15T22:00:00Z",
    summary: "The altitude of Polaris above the northern horizon equals your geographic latitude — around 51.5° in London.",
    observationPrompt: "Follow the line from Merak through Dubhe about five times their spacing to locate Polaris in Ursa Minor.",
  },
  {
    id: "southern-cross",
    chapter: 3,
    title: "Navigating by the Southern Cross",
    focusAbbr: "Cru",
    cityId: "sydney",
    isoTime: "2026-05-10T12:00:00Z",
    summary: "From southern latitudes like Sydney, Crux wheels high above the horizon while Centaurus's twin Pointers confirm its identity.",
    observationPrompt: "Extend the long axis from Gacrux through Acrux roughly 4.5× to estimate the south celestial pole.",
  },
  {
    id: "galactic-core",
    chapter: 4,
    title: "Scorpius & the Milky Way Core",
    focusAbbr: "Sco",
    cityId: "cape-town",
    isoTime: "2026-07-15T19:30:00Z",
    summary: "During southern winter nights, Scorpius climbs near the zenith directly alongside Sagittarius and the galactic center.",
    observationPrompt: "Compare the cool blue-white color of Spica and Rigel with the warm amber supergiant Antares.",
  },
];
