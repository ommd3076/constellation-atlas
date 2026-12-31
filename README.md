# Constellation Atlas — Interactive 3D WebGL Sky Explorer

An interactive celestial atlas built with **Three.js (WebGL + custom GLSL shaders)**, **Anime.js**, **Astronomy Engine**, **React 18**, and **TypeScript**.

## Features

- **All 88 Official IAU Constellations** loaded from `data/constellations.json`, searchable and filterable by quadrant (`NQ1–NQ4`, `SQ1–SQ4`), horizon visibility, and 3D plotted geometry.
- **23 Plotted 3D Constellation Figures** across both Northern and Southern hemispheres (Orion, Ursa Major, Ursa Minor, Cassiopeia, Cygnus, Lyra, Aquila, Bootes, Pegasus, Andromeda, Auriga, Perseus, Leo, Gemini, Taurus, Canis Major, Canis Minor, Crux, Centaurus, Scorpius, Virgo, Carina, Sagittarius) using real J2000 bright star coordinates.
- **Accurate Astronomical Transforms**: Powered by `astronomy-engine` (`RA/Dec → Alt/Az` with atmospheric refraction), Local Sidereal Time, Sun/Moon twilight background shifts, and live horizon visibility checks.
- **Custom GLSL Star Shaders & Milky Way**: Anti-aliased glowing spectral star discs (O/B/A/F/G/K/M blackbody colors), subtle twinkling, and a tilted galactic Milky Way field.
- **Anime.js Camera Choreography & Motion**: Shortest-arc spherical fly-to animations when selecting any star, constellation, or guided chapter, plus staggered drawer entrances honoring `prefers-reduced-motion`.
- **Interactive Sky Controls**: Drag to orbit, scroll to zoom, click/tap stars via 3D raycasting, switch between 9 global city presets or GPS geolocation, scrub UTC date/time with live playback (`1×–3600×`), toggle sky layers or reduced-graphics mode, and save targets locally to your observing log.
- **4 Guided Observing Lessons**: Step-by-step chapters spanning Bengaluru, London, Sydney, and Cape Town.

## Quick Start

```bash
npm install
npm test
npm run build
npm run dev
```

Open `http://localhost:5175`.

## Verification

- `npm test` — Vitest suite verifying Polaris pole altitude, southern Crux visibility, sphere projection, all 88 IAU records, star bounds, figure links, and lesson targets.
- `npm run build` — Strict TypeScript check (`tsc --noEmit`) and Vite production bundle.
