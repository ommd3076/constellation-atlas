import * as THREE from "three";

export function disposeSceneTree(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const anyObj = obj as THREE.Mesh;
    if (anyObj.geometry) anyObj.geometry.dispose();
    if (anyObj.material) {
      const mats = Array.isArray(anyObj.material) ? anyObj.material : [anyObj.material];
      for (const m of mats) m.dispose();
    }
  });
}
