// Apple WWDC "Designing Fluid Interfaces" physics utilities

/**
 * Projects resting position from release velocity using Apple's exponential-decay
 * deceleration formula (not textbook v²/2a).
 * decelerationRate ≈ 0.998 for normal scroll feel; 0.99 for snappier throws.
 */
export function project(initialVelocityPxPerSec: number, decelerationRate = 0.998): number {
  return ((initialVelocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate);
}

/**
 * Progressive rubber-banding resistance past a boundary.
 * Real surfaces slow continuously rather than hitting a hard stop.
 */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  if (dimension <= 0) return 0;
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

/** Critically damped UI spring — smooth settle, zero decorative bounce (damping 1.0, response 0.4s) */
export const SPRING_DEFAULT = {
  type: "spring" as const,
  bounce: 0,
  duration: 0.4,
};

/** Snappier critically damped spring for segmented controls & toggles (damping 1.0, response 0.3s) */
export const SPRING_SNAPPY = {
  type: "spring" as const,
  bounce: 0,
  duration: 0.3,
};

/** Under-damped spring reserved strictly for momentum/flick gesture releases (damping ~0.82) */
export const SPRING_MOMENTUM = {
  type: "spring" as const,
  bounce: 0.18,
  duration: 0.36,
};

/** Tracks a short sliding window of pointer samples to compute accurate release velocity (px/s). */
export class VelocityTracker {
  private samples: Array<{ value: number; time: number }> = [];

  add(value: number, time = performance.now()) {
    this.samples.push({ value, time });
    // Keep last 80ms of motion
    const cutoff = time - 80;
    while (this.samples.length > 2 && this.samples[0].time < cutoff) {
      this.samples.shift();
    }
  }

  getVelocity(): number {
    if (this.samples.length < 2) return 0;
    const first = this.samples[0];
    const last = this.samples[this.samples.length - 1];
    const dt = (last.time - first.time) / 1000;
    if (dt <= 0.001) return 0;
    return (last.value - first.value) / dt;
  }

  reset() {
    this.samples = [];
  }
}
