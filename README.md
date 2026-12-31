# Constellation Atlas — Interactive 3D WebGL Sky Explorer

An interactive Stellarium-inspired celestial observatory built with **Three.js (WebGL + custom GLSL shaders)**, **Anime.js**, **Astronomy Engine**, **React 18**, and **TypeScript**.

## Features

- **All 88 Official IAU Constellations** loaded from `data/constellations.json`, searchable and filterable by quadrant (`NQ1–NQ4`, `SQ1–SQ4`), horizon visibility, and 3D plotted geometry.
- **33 Plotted 3D Constellation Figures** across Northern and Southern hemispheres with **140+ real J2000 bright stars** and **6 major asterism guides** (Summer Triangle, Winter Triangle, Winter Hexagon, Spring Diamond, Southern Pointers, Dipper Pointer Line).
- **Live Solar System Engine**: Real-time positions, visual magnitudes, AU distances, and Moon phase / illumination % for the **Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, and Neptune**.
- **16 Deep-Sky Objects (Messier / NGC)**: Andromeda (M31), Orion Nebula (M42), Pleiades (M45), Crab Nebula (M1), M13, Lagoon (M8), Ring (M57), Whirlpool (M51), M81, Sombrero (M104), Omega Centauri, LMC, SMC, Carina Nebula, Beehive (M44), and Double Cluster.
- **Rayleigh Atmosphere Dome GLSL Shader**: Horizon glow transitions naturally between deep astronomical night, twilight, and daylight based on real Sun altitude.
- **Tonight's Sky Planner & Active Meteor Showers**: Live Moon interference advisory, 9 annual meteor showers (Quadrantids through Ursids), top targets above the horizon, and **Markdown observing-plan export**.
- **24-Hour Altitude Curve Charts**: Embedded SVG rise/transit/set visibility curves inside every star and constellation inspector.
- **Omni-Search Command Palette (`/`, `Cmd+K`)** across all 88 constellations, 140+ stars, and Messier/NGC objects.
- **Red Night-Vision Mode** for dark-adapted outdoor stargazing.
- **4 Guided Sky Lessons** with Anime.js shortest-arc spherical camera fly-to animations.

## Quick Start

```bash
npm install
npm test
npm run build
npm run dev
```

Open `http://localhost:5175`.
