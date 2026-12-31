import * as THREE from "three";
import { CONSTELLATION_FIGURES } from "../data/figures";
import { STAR_BY_ID } from "../data/stars";

export interface ProjectedStar {
  id: string;
  position: THREE.Vector3;
  altDeg: number;
  azDeg: number;
}

export interface ConstellationLinesRig {
  group: THREE.Group;
  updatePositions: (
    starPositions: Map<string, ProjectedStar>,
    selectedAbbr: string | null,
    hoveredAbbr: string | null
  ) => void;
}

export function createConstellationLines(): ConstellationLinesRig {
  const group = new THREE.Group();
  const entries = new Map<
    string,
    { line: THREE.LineSegments; material: THREE.LineBasicMaterial; segments: [string, string][] }
  >();

  for (const fig of CONSTELLATION_FIGURES) {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(fig.segments.length * 2 * 3), 3)
    );
    const material = new THREE.LineBasicMaterial({
      color: 0xc8d4ea,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const line = new THREE.LineSegments(geom, material);
    line.userData.abbr = fig.abbr;
    group.add(line);
    entries.set(fig.abbr, { line, material, segments: fig.segments });
  }

  function updatePositions(
    starPositions: Map<string, ProjectedStar>,
    selectedAbbr: string | null,
    hoveredAbbr: string | null
  ): void {
    for (const [abbr, entry] of entries) {
      const attr = entry.line.geometry.getAttribute("position") as THREE.BufferAttribute;
      let idx = 0;
      for (const [aId, bId] of entry.segments) {
        const a = starPositions.get(aId);
        const b = starPositions.get(bId);
        if (!a || !b || !STAR_BY_ID.has(aId) || !STAR_BY_ID.has(bId)) continue;
        attr.setXYZ(idx++, a.position.x, a.position.y, a.position.z);
        attr.setXYZ(idx++, b.position.x, b.position.y, b.position.z);
      }
      attr.needsUpdate = true;

      if (abbr === selectedAbbr) {
        entry.material.color.setHex(0xe4b65e);
        entry.material.opacity = 0.95;
      } else if (abbr === hoveredAbbr) {
        entry.material.color.setHex(0xf2f0e8);
        entry.material.opacity = 0.72;
      } else {
        entry.material.color.setHex(0xb8cae6);
        entry.material.opacity = 0.26;
      }
    }
  }

  return { group, updatePositions };
}
