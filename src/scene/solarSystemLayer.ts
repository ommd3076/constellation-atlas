import * as THREE from "three";
import { horizontalToCartesian, SKY_RADIUS } from "../astro/coordinates";
import type { SolarSystemBodyState } from "../astro/solarSystem";

export interface SolarSystemRig {
  group: THREE.Group;
  sync: (bodies: SolarSystemBodyState[]) => void;
}

export function createSolarSystemLayer(): SolarSystemRig {
  const group = new THREE.Group();
  const meshes = new Map<string, THREE.Mesh>();

  function sync(bodies: SolarSystemBodyState[]): void {
    for (const body of bodies) {
      let mesh = meshes.get(body.id);
      if (!mesh) {
        const radius = body.id === "sun" ? 3.1 : body.id === "moon" ? 2.4 : 1.0 + body.radiusPx * 0.06;
        mesh = new THREE.Mesh(
          new THREE.SphereGeometry(radius, 18, 14),
          new THREE.MeshBasicMaterial({ color: body.color })
        );
        mesh.userData.bodyId = body.id;
        meshes.set(body.id, mesh);
        group.add(mesh);
      }
      const pos = horizontalToCartesian(body.hor.altDeg, body.hor.azDeg, SKY_RADIUS - 3);
      mesh.position.set(pos.x, pos.y, pos.z);
    }
  }

  return { group, sync };
}
