export { colors } from "./colors";
export { typography } from "./typography";
export { spacing } from "./spacing";
export { componentStyles, canvasColors } from "./componentStyles";
export { generateThemeCssVars } from "./cssVars";
export {
  motionTokens,
  durations,
  easings,
  cssEasings,
  transitions,
  toCssEasing,
  toSeconds,
} from "./motion";

import { colors } from "./colors";
import { typography } from "./typography";
import { spacing } from "./spacing";
import { componentStyles, canvasColors } from "./componentStyles";
import { motionTokens } from "./motion";

export const theme = {
  colors,
  typography,
  spacing,
  componentStyles,
  canvasColors,
  motion: motionTokens,
} as const;

export type Theme = typeof theme;
