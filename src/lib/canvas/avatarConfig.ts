export const AVATAR_SPRITE = {
  path: "/assets/sprites/avatar/avatar-idle-down.png",
  width: 32,
  height: 46,
  /* Empty rows below the feet in the source PNG. Subtracted when positioning so the
     character stands on the tile floor instead of hovering above it. */
  bottomPadding: 1,
} as const;

export const AVATAR_GLIDE = {
  /* Exponential smoothing time constant. The avatar closes ~63% of the remaining
     distance every `timeConstantMs`, independent of the display refresh rate. */
  timeConstantMs: 70,
  snapThreshold: 0.02,
} as const;

export const AVATAR_PACE = {
  /** Delay between tiles while a key stays pressed. */
  keyRepeatMs: 160,
  /** Delay between tiles while following a clicked path. */
  pathStepMs: 130,
} as const;
