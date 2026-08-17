export const spacing = {
  tileSize: 32,
  mapCols: 20,
  mapRows: 14,
  maxMapWidth: 1120,
  pixelBorder: 3,
  panelPadding: {
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
  },
  gap: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
  },
} as const;

export type ThemeSpacing = typeof spacing;
