import * as THREE from "three";
import { makeObserver, raDecToSkyVector, SKY_RADIUS } from "../astro/coordinates";
import { DEEP_SKY_OBJECTS } from "../data/deepSky";
import type { CityPreset } from "../types/astro";

export interface DeepSkyRig {
  group: THREE.Group;
  sync: (city: CityPreset, date: Date) => void;
}

export function createDeepSkyLayer(): DeepSkyRig {
  const group = new THREE.Group();
  const markers = new Map<string, THREE.Mesh>();

  for (const dso of DEEP_SKY_OBJECTS) {
    const geom =
      dso.kind === "galaxy" || dso.kind === "dwarf-galaxy"
        ? new THREE.RingGeometry(0.9, 1.55, 24)
        : new THREE.CircleGeometry(1.15, 16);
    const mat = new THREE.MeshBasicMaterial({
      color: dso.color,
      transparent: true,
      opacity: 0.52,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.userData.dsoId = dso.id;
    markers.set(dso.id, mesh);
    group.add(mesh);
  }

  function sync(city: CityPreset, date: Date): void {
    const obs = makeObserver(city);
    for (const dso of DEEP_SKY_OBJECTS) {
      const m = markers.get(dso.id);
      if (!m) continue;
      const v = raDecToSkyVector(dso.raHours, dso.decDeg, date, obs, SKY_RADIUS - 2);
      m.position.set(v.x, v.y, v.z);
      m.lookAt(0, 0, 0);
    }
  }

  return { group, sync };
}
