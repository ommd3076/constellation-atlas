import anime from "animejs";

export interface ViewAngles {
  yaw: number; // radians, azimuth around Y axis
  pitch: number; // radians, elevation above/below horizon
  fov: number;
}

function shortestAngleDelta(from: number, to: number): number {
  let diff = (to - from) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export function animateCameraFocus(
  state: ViewAngles,
  target: Partial<ViewAngles>,
  onUpdate: () => void,
  reducedMotion = false
): anime.AnimeInstance | null {
  anime.remove(state);
  const nextYaw =
    target.yaw !== undefined ? state.yaw + shortestAngleDelta(state.yaw, target.yaw) : state.yaw;
  const nextPitch = target.pitch ?? state.pitch;
  const nextFov = target.fov ?? state.fov;

  if (reducedMotion) {
    state.yaw = nextYaw;
    state.pitch = nextPitch;
    state.fov = nextFov;
    onUpdate();
    return null;
  }

  return anime({
    targets: state,
    yaw: nextYaw,
    pitch: nextPitch,
    fov: nextFov,
    duration: 920,
    easing: "easeOutCubic",
    update: onUpdate,
  });
}
