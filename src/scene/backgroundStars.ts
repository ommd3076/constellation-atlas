import * as THREE from "three";
import { SKY_RADIUS } from "../astro/coordinates";
import { createStarShaderMaterial } from "./starShader";

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createBackgroundStarfield(count = 3200): THREE.Points {
  const rng = mulberry32(20261231);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const c = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const inBand = i < count * 0.42;
    const theta = rng() * Math.PI * 2;
    let phi: number;
    if (inBand) {
      // Cluster 42% of faint stars into a tilted galactic Milky Way plane.
      const gaussian = (rng() + rng() + rng() - 1.5) * 0.28;
      phi = Math.PI * 0.5 + gaussian;
    } else {
      phi = Math.acos(2 * rng() - 1);
    }

    const r = SKY_RADIUS + 18 + rng() * 14;
    let x = r * Math.sin(phi) * Math.cos(theta);
    let y = r * Math.cos(phi);
    let z = r * Math.sin(phi) * Math.sin(theta);

    if (inBand) {
      // Tilt the Milky Way plane ~60° for realistic sky orientation.
      const tilt = 1.04;
      const ny = y * Math.cos(tilt) - z * Math.sin(tilt);
      const nz = y * Math.sin(tilt) + z * Math.cos(tilt);
      y = ny;
      z = nz;
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    const tint = rng();
    if (tint < 0.22) c.setHex(0xb8d0ff);
    else if (tint < 0.36) c.setHex(0xffd7ab);
    else c.setHex(0xeaf0fb);

    const lum = inBand ? 0.28 + rng() * 0.42 : 0.35 + rng() * 0.55;
    colors[i * 3] = c.r * lum;
    colors[i * 3 + 1] = c.g * lum;
    colors[i * 3 + 2] = c.b * lum;

    sizes[i] = inBand ? 1.4 + rng() * 2.1 : 1.6 + rng() * 2.8;
    phases[i] = rng() * Math.PI * 2;
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geom.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geom.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geom.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

  return new THREE.Points(geom, createStarShaderMaterial(0.45));
}
