export const colors = {
  world: {
    wallDark: "#3D3429",
    wallLight: "#5C4F3D",
    floorWood: "#8B7355",
    floorWoodLight: "#A0896C",
    rugTeal: "#4A7C72",
    rugTealDark: "#3A6359",
    accentWarm: "#C4845C",
    bgOuter: "#1E1B2E",
  },
  ui: {
    dialogBg: "#2A2520",
    dialogBorder: "#E8D5B5",
    dialogText: "#F5EFE6",
    dialogAccent: "#7CB09A",
    dialogTitle: "#FFD97D",
    dialogMuted: "#B8A99A",
    hotspotGlow: "#7CB09A",
    overlay: "rgba(15, 13, 20, 0.72)",
  },
  classic: {
    bg: "#FAF7F2",
    surface: "#FFFFFF",
    text: "#2A2520",
    textMuted: "#5C5348",
    border: "#E8D5B5",
    accent: "#4A7C72",
    accentHover: "#3A6359",
  },
  semantic: {
    success: "#7CB09A",
    warning: "#FFD97D",
    error: "#E07A5F",
    info: "#6B9AC4",
  },
} as const;

export type ThemeColors = typeof colors;
export type ColorGroup = keyof ThemeColors;
