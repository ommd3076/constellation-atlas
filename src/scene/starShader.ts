import * as THREE from "three";

const VERTEX_SHADER = `
attribute float aSize;
attribute vec3 aColor;
attribute float aPhase;
uniform float uTime;
uniform float uPixelRatio;
uniform float uTwinkle;
varying vec3 vColor;
varying float vAlpha;

void main() {
  vColor = aColor;
  float shimmer = 1.0 - uTwinkle * 0.18 * (0.5 + 0.5 * sin(uTime * 1.9 + aPhase));
  vAlpha = shimmer;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp(aSize * uPixelRatio, 1.5, 34.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

const FRAGMENT_SHADER = `
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 centered = gl_PointCoord - vec2(0.5);
  float dist = length(centered);
  if (dist > 0.5) discard;
  float core = smoothstep(0.18, 0.0, dist);
  float halo = pow(max(0.0, 1.0 - dist * 2.0), 2.4);
  float alpha = clamp((core * 0.95 + halo * 0.65) * vAlpha, 0.0, 1.0);
  gl_FragColor = vec4(vColor + vec3(core * 0.25), alpha);
}
`;

export function createStarShaderMaterial(twinkle = 1.0): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uTwinkle: { value: twinkle },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}
