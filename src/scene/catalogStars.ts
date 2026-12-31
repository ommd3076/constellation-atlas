import * as THREE from "three";
import { magnitudeToSize, spectralColor } from "../astro/spectral";
import { STAR_CATALOG } from "../data/stars";
import { createStarShaderMaterial } from "./starShader";
import type { ProjectedStar } from "./constellationLayer";

export interface CatalogStarsRig {
  points: THREE.Points;
  hitGroup: THREE.Group;
  material: THREE.ShaderMaterial;
  sync: (starPositions: Map<string, ProjectedStar>, selectedStarId: string | null) => void;
}

export function createCatalogStars(): CatalogStarsRig {
  const count = STAR_CATALOG.length;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  const hitGroup = new THREE.Group();
  const hitGeom = new THREE.SphereGeometry(2.6, 8, 8);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitMeshes = new Map<string, THREE.Mesh>();

  STAR_CATALOG.forEach((star, idx) => {
    const col = new THREE.Color(spectralColor(star.spectral));
    colors[idx * 3] = col.r;
    colors[idx * 3 + 1] = col.g;
    colors[idx * 3 + 2] = col.b;
    sizes[idx] = magnitudeToSize(star.vmag) * 1.45;
    phases[idx] = idx * 0.73;

    const hitMesh = new THREE.Mesh(hitGeom, hitMat);
    hitMesh.userData.starId = star.id;
    hitGroup.add(hitMesh);
    hitMeshes.set(star.id, hitMesh);
  });

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geom.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geom.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geom.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

  const material = createStarShaderMaterial(0.85);
  const points = new THREE.Points(geom, material);

  function sync(starPositions: Map<string, ProjectedStar>, selectedStarId: string | null): void {
    const posAttr = geom.getAttribute("position") as THREE.BufferAttribute;
    const sizeAttr = geom.getAttribute("aSize") as THREE.BufferAttribute;
    STAR_CATALOG.forEach((star, idx) => {
      const p = starPositions.get(star.id);
      if (!p) return;
      posAttr.setXYZ(idx, p.position.x, p.position.y, p.position.z);
      sizeAttr.setX(
        idx,
        magnitudeToSize(star.vmag) * (star.id === selectedStarId ? 2.25 : 1.45)
      );
      hitMeshes.get(star.id)?.position.copy(p.position);
    });
    posAttr.needsUpdate = true;
    sizeAttr.needsUpdate = true;
  }

  return { points, hitGroup, material, sync };
}
