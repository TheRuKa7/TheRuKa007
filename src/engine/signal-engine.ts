import * as THREE from "three";
import type { ForkChoice, StationId } from "@/types/portfolio";

export interface SignalRoute {
  stationOrder: StationId[];
  curve: THREE.CatmullRomCurve3;
  forkBranchCurves: Record<ForkChoice, THREE.CatmullRomCurve3>;
}

/**
 * Signal Engine — builds physical 3D conduit paths and GLSL shader uniforms
 * for the glowing amber pulse traveling across the Decision Machine.
 */
export function buildSignalRoutes(): SignalRoute {
  const mainPoints = [
    new THREE.Vector3(-2.2, 0.32, 1.3), // Origin (railway crossing)
    new THREE.Vector3(-1.3, 0.34, 0.8),
    new THREE.Vector3(-0.3, 0.42, 0.2), // Intelligence Engine
    new THREE.Vector3(0.8, 0.36, 0.3),
    new THREE.Vector3(1.8, 0.4, 0.4), // Exchange drum
    new THREE.Vector3(1.9, 0.38, -0.6),
    new THREE.Vector3(1.7, 0.36, -1.4), // Network matrix
    new THREE.Vector3(0.2, 0.38, -1.6),
    new THREE.Vector3(-1.7, 0.36, -1.3), // Workshop bench
    new THREE.Vector3(-0.8, 0.44, -1.8),
    new THREE.Vector3(0, 0.65, -1.9), // Signal tower
  ];

  const forkOrigin = new THREE.Vector3(-0.3, 0.42, 0.2);

  const forkBranchCurves: Record<ForkChoice, THREE.CatmullRomCurve3> = {
    continue: new THREE.CatmullRomCurve3([
      forkOrigin,
      new THREE.Vector3(0.45, 0.56, 0.55),
      new THREE.Vector3(1.25, 0.44, 0.42),
      new THREE.Vector3(1.8, 0.4, 0.4),
    ]),
    clarify: new THREE.CatmullRomCurve3([
      forkOrigin,
      new THREE.Vector3(0.15, 0.78, -0.15),
      new THREE.Vector3(0.95, 0.62, -0.1),
      new THREE.Vector3(1.8, 0.4, 0.4),
    ]),
    escalate: new THREE.CatmullRomCurve3([
      forkOrigin,
      new THREE.Vector3(-0.3, 0.55, -0.55),
      new THREE.Vector3(-0.9, 0.48, -1.1),
      new THREE.Vector3(-1.7, 0.36, -1.3),
    ]),
  };

  return {
    stationOrder: [
      "origin",
      "intelligence",
      "exchange",
      "network",
      "workshop",
      "signal",
    ],
    curve: new THREE.CatmullRomCurve3(mainPoints, false, "catmullrom", 0.35),
    forkBranchCurves,
  };
}

export function createSignalPulseShader(isNight: boolean): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uPulseColor: {
        value: new THREE.Color(isNight ? "#ff7148" : "#f45124"),
      },
      uBaseColor: {
        value: new THREE.Color(isNight ? "#2b8a7e" : "#14534b"),
      },
      uProgress: { value: 0.35 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uPulseColor;
      uniform vec3 uBaseColor;
      uniform float uProgress;
      varying vec2 vUv;

      void main() {
        float wave = fract(vUv.x * 2.0 - uTime * 0.45);
        float head = smoothstep(0.0, 0.14, wave) * (1.0 - smoothstep(0.14, 0.42, wave));
        float targetFocus = 1.0 - smoothstep(0.0, 0.25, abs(vUv.x - uProgress));
        vec3 col = mix(uBaseColor, uPulseColor, clamp(head * 0.9 + targetFocus * 0.65, 0.0, 1.0));
        float alpha = 0.45 + head * 0.55;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

export function stationToProgress(stationId: StationId): number {
  const map: Record<StationId, number> = {
    origin: 0.04,
    intelligence: 0.24,
    exchange: 0.46,
    network: 0.66,
    workshop: 0.84,
    signal: 0.98,
  };
  return map[stationId];
}
