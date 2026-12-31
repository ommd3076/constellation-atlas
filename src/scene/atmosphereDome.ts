import * as THREE from "three";

const DOME_VERT = `
varying vec3 vWorldDir;
void main() {
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const DOME_FRAG = `
uniform vec3 uZenithColor;
uniform vec3 uHorizonColor;
uniform vec3 uSunDir;
uniform float uTwilight;
varying vec3 vWorldDir;

void main() {
  float h = clamp(vWorldDir.y, 0.0, 1.0);
  vec3 sky = mix(uHorizonColor, uZenithColor, pow(h, 0.52));
  float sunGlow = pow(max(dot(normalize(vWorldDir), normalize(uSunDir)), 0.0), 6.0);
  sky += vec3(0.85, 0.48, 0.22) * sunGlow * uTwilight * 0.45;
  gl_FragColor = vec4(sky, 1.0);
}
`;

export interface AtmosphereDomeRig {
  mesh: THREE.Mesh;
  update: (sunAltDeg: number, sunDir: THREE.Vector3) => void;
}

export function createAtmosphereDome(): AtmosphereDomeRig {
  const mat = new THREE.ShaderMaterial({
    vertexShader: DOME_VERT,
    fragmentShader: DOME_FRAG,
    uniforms: {
      uZenithColor: { value: new THREE.Color(0x03060c) },
      uHorizonColor: { value: new THREE.Color(0x08101e) },
      uSunDir: { value: new THREE.Vector3(0, -1, 0) },
      uTwilight: { value: 0.0 },
    },
    side: THREE.BackSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(220, 32, 20), mat);

  function update(sunAltDeg: number, sunDir: THREE.Vector3): void {
    mat.uniforms.uSunDir.value.copy(sunDir);
    if (sunAltDeg > 4) {
      mat.uniforms.uZenithColor.value.setHex(0x16335b);
      mat.uniforms.uHorizonColor.value.setHex(0x3a6494);
      mat.uniforms.uTwilight.value = 0.25;
    } else if (sunAltDeg > -8) {
      mat.uniforms.uZenithColor.value.setHex(0x0b162d);
      mat.uniforms.uHorizonColor.value.setHex(0x2d3550);
      mat.uniforms.uTwilight.value = 0.95;
    } else if (sunAltDeg > -18) {
      mat.uniforms.uZenithColor.value.setHex(0x060b16);
      mat.uniforms.uHorizonColor.value.setHex(0x101a2d);
      mat.uniforms.uTwilight.value = 0.35;
    } else {
      mat.uniforms.uZenithColor.value.setHex(0x03060c);
      mat.uniforms.uHorizonColor.value.setHex(0x08111f);
      mat.uniforms.uTwilight.value = 0.0;
    }
  }

  return { mesh, update };
}
