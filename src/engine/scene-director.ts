import * as THREE from "three";
import { getStationById } from "@/content/stations";
import { dampValue } from "@/engine/motion-director";
import type { StationId } from "@/types/portfolio";

export interface CameraRigState {
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
}

/**
 * Scene Director — interpolates camera position and focus targets between
 * the six mechanical stations without triggering React re-renders.
 */
export function stepSceneCamera(
  rig: CameraRigState,
  camera: THREE.Camera,
  activeStation: StationId,
  pointer: { x: number; y: number },
  enableParallax: boolean,
  delta: number
): void {
  const station = getStationById(activeStation);
  const parallaxX = enableParallax ? pointer.x * 0.24 : 0;
  const parallaxY = enableParallax ? pointer.y * 0.14 : 0;

  const targetPosX = station.cameraPosition[0] + parallaxX;
  const targetPosY = station.cameraPosition[1] + parallaxY;
  const targetPosZ = station.cameraPosition[2];

  const lambda = 4.2;
  rig.position.x = dampValue(rig.position.x, targetPosX, lambda, delta);
  rig.position.y = dampValue(rig.position.y, targetPosY, lambda, delta);
  rig.position.z = dampValue(rig.position.z, targetPosZ, lambda, delta);

  rig.lookAt.x = dampValue(rig.lookAt.x, station.lookAt[0], lambda, delta);
  rig.lookAt.y = dampValue(rig.lookAt.y, station.lookAt[1], lambda, delta);
  rig.lookAt.z = dampValue(rig.lookAt.z, station.lookAt[2], lambda, delta);

  camera.position.copy(rig.position);
  camera.lookAt(rig.lookAt);
}
