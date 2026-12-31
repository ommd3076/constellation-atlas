import * as THREE from "three";
import { ASTERISMS } from "../data/asterisms";
import type { ProjectedStar } from "./constellationLayer";

export interface AsterismRig {
  group: THREE.Group;
  sync: (starPositions: Map<string, ProjectedStar>) => void;
}

export function createAsterismLayer(): AsterismRig {
  const group = new THREE.Group();
  const entries = ASTERISMS.map((ast) => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(ast.segments.length * 2 * 3), 3)
    );
    const mat = new THREE.LineBasicMaterial({
      color: ast.color,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const line = new THREE.LineSegments(geom, mat);
    group.add(line);
    return { ast, line };
  });

  function sync(starPositions: Map<string, ProjectedStar>): void {
    for (const { ast, line } of entries) {
      const attr = line.geometry.getAttribute("position") as THREE.BufferAttribute;
      let idx = 0;
      for (const [aId, bId] of ast.segments) {
        const a = starPositions.get(aId);
        const b = starPositions.get(bId);
        if (!a || !b) continue;
        attr.setXYZ(idx++, a.position.x, a.position.y, a.position.z);
        attr.setXYZ(idx++, b.position.x, b.position.y, b.position.z);
      }
      attr.needsUpdate = true;
    }
  }

  return { group, sync };
}
