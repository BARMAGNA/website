export type ButtonEffect = "tactile" | "induction";
export type ButtonActivity = "idle" | "preparing" | "ready";

export function createButtonMotion() {
  return {
    level: 0.56,
    gulp: 0,
    slosh: 0.4,
    tilt: 0,
    tiltTarget: 0,
    lastX: null as number | null,
    arcs: 2.4,
    arcsTarget: 2.4,
    flash: 0,
    activity: "idle" as ButtonActivity,
    time: 0,
  };
}

export type ButtonMotion = ReturnType<typeof createButtonMotion>;

export function updateButtonActivity(
  motion: ButtonMotion,
  activity: ButtonActivity,
  interacting: boolean,
) {
  if (activity !== motion.activity) {
    if (activity === "ready") motion.flash = 0.85;
    if (activity === "preparing") motion.flash = 0.35;
    motion.activity = activity;
  }
  if (activity === "preparing") {
    motion.arcsTarget = 7.2;
    return;
  }
  motion.arcsTarget = interacting ? 5.8 : 2.4;
}

export function moveButtonLiquid(motion: ButtonMotion, position: number) {
  const x = Math.max(0, Math.min(1, position));
  if (motion.lastX !== null) {
    motion.slosh = Math.min(
      1.4,
      motion.slosh + Math.abs(x - motion.lastX) * 2.6,
    );
  }
  motion.lastX = x;
  motion.tiltTarget = (x - 0.5) * 2;
}

/** Exponential settling keeps interaction consistent across display refresh rates. */
export function advanceButtonMotion(motion: ButtonMotion, elapsed: number) {
  const dt = Math.max(0, Math.min(0.05, elapsed));
  motion.slosh *= Math.exp(-1.5 * dt);
  motion.gulp *= Math.exp(-1.1 * dt);
  motion.flash *= Math.exp(-3.6 * dt);
  motion.tilt += (motion.tiltTarget - motion.tilt) * (1 - Math.exp(-5 * dt));
  motion.level +=
    (0.56 - 0.36 * motion.gulp - motion.level) * (1 - Math.exp(-5.5 * dt));
  motion.arcs += (motion.arcsTarget - motion.arcs) * (1 - Math.exp(-5 * dt));
  motion.time += dt * (0.6 + (motion.arcs / 6) * 1.1 + motion.flash * 1.8);
}
