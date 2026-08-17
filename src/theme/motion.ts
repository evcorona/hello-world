/**
 * Single timing scale for every animation in the app. Tiers follow the
 * interaction-design guideline: the heavier the change on screen, the longer it
 * may take, and nothing decorative is allowed to outlast its tier.
 */
export const durations = {
  /** Hovers, taps, cursor feedback. */
  micro: 120,
  /** Chips, banners, zone indicator. */
  small: 240,
  /** Modals, dialogs. */
  medium: 360,
  /** Choreographed sequences. */
  complex: 600,
} as const;

/**
 * Cubic-bezier control points. `enter` decelerates so incoming elements settle,
 * `exit` accelerates so leaving elements get out of the way, `move` is symmetric
 * for elements travelling between two positions, and `overshoot` adds bounce.
 */
export const easings = {
  enter: [0.16, 1, 0.3, 1],
  exit: [0.55, 0, 1, 0.45],
  move: [0.65, 0, 0.35, 1],
  overshoot: [0.34, 1.56, 0.64, 1],
} as const;

export type EasingName = keyof typeof easings;
export type DurationName = keyof typeof durations;

export function toCssEasing(name: EasingName): string {
  return `cubic-bezier(${easings[name].join(", ")})`;
}

export const cssEasings = {
  enter: toCssEasing("enter"),
  exit: toCssEasing("exit"),
  move: toCssEasing("move"),
  overshoot: toCssEasing("overshoot"),
} as const;

/** Framer Motion expects seconds, the scale above is authored in milliseconds. */
export function toSeconds(duration: DurationName): number {
  return durations[duration] / 1000;
}

export const transitions = {
  micro: { duration: toSeconds("micro"), ease: easings.enter },
  small: { duration: toSeconds("small"), ease: easings.enter },
  medium: { duration: toSeconds("medium"), ease: easings.enter },
  exit: { duration: toSeconds("micro"), ease: easings.exit },
  /** Physical feel for elements the user pushes directly. */
  press: { type: "spring", stiffness: 400, damping: 17 },
  /** Shared-layout indicator sliding between targets. */
  indicator: { type: "spring", stiffness: 500, damping: 30 },
} as const;

export const motionTokens = {
  durations,
  easings,
  cssEasings,
  transitions,
} as const;
