export const typography = {
  fonts: {
    pixel: "var(--font-press-start)",
    body: "var(--font-dm-sans)",
  },
  sizes: {
    pixelXs: "0.625rem",
    pixelSm: "0.75rem",
    pixelMd: "0.875rem",
    bodySm: "0.875rem",
    bodyMd: "1rem",
    bodyLg: "1.125rem",
    headingSm: "1.25rem",
    headingMd: "1.5rem",
    headingLg: "2rem",
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  letterSpacing: {
    pixel: "0.05em",
    normal: "0",
  },
} as const;

export type ThemeTypography = typeof typography;
