import * as THREE from "three";
import { SKY_RADIUS } from "../astro/coordinates";

function createCirclePoints(radius: number, segments = 128): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
  }
  return pts;
}

export interface SkyGridRig {
  horizonGroup: THREE.Group;
  altAzGrid: THREE.Group;
  eclipticRing: THREE.Line;
}

export function createSkyGrids(): SkyGridRig {
  const horizonGroup = new THREE.Group();
  const r = SKY_RADIUS - 1;

  // Translucent ground hemisphere mask below the local horizon.
  const groundDisk = new THREE.Mesh(
    new THREE.CircleGeometry(r + 6, 96),
    new THREE.MeshBasicMaterial({
      color: 0x050910,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  groundDisk.rotation.x = Math.PI * 0.5;
  groundDisk.position.y = -0.35;
  horizonGroup.add(groundDisk);

  // Brass horizon circle.
  const horizonLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(createCirclePoints(r)),
    new THREE.LineBasicMaterial({
      color: 0xe4b65e,
      transparent: true,
      opacity: 0.48,
    })
  );
  horizonGroup.add(horizonLine);

  // Altitude rings (30°, 60°) and azimuth meridians.
  const altAzGrid = new THREE.Group();
  const gridMat = new THREE.LineBasicMaterial({
    color: 0x7a8ca8,
    transparent: true,
    opacity: 0.16,
  });

  for (const altDeg of [15, 30, 45, 60, 75]) {
    const alt = (altDeg * Math.PI) / 180;
    const ring = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(createCirclePoints(r * Math.cos(alt))),
      gridMat
    );
    ring.position.y = r * Math.sin(alt);
    altAzGrid.add(ring);
  }

  for (let az = 0; az < 180; az += 30) {
    const rad = (az * Math.PI) / 180;
    const arcPts: THREE.Vector3[] = [];
    for (let s = 0; s <= 64; s++) {
      const phi = (s / 64) * Math.PI;
      const y = Math.sin(phi) * r;
      const horiz = Math.cos(phi) * r;
      arcPts.push(new THREE.Vector3(Math.sin(rad) * horiz, y, -Math.cos(rad) * horiz));
    }
    altAzGrid.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(arcPts), gridMat));
  }

  // Ecliptic plane ring tilted 23.4° relative to celestial equator baseline.
  const eclipticRing = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(createCirclePoints(r - 0.5)),
    new THREE.LineBasicMaterial({
      color: 0xe4b65e,
      transparent: true,
      opacity: 0.32,
    })
  );
  eclipticRing.rotation.z = (23.44 * Math.PI) / 180;
  eclipticRing.rotation.x = 0.28;

  return { horizonGroup, altAzGrid, eclipticRing };
}
