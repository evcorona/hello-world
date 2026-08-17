import type { Config } from "tailwindcss";
import { colors } from "./src/theme/colors";
import { typography } from "./src/theme/typography";
import { cssEasings, durations } from "./src/theme/motion";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/theme/**/*.{js,ts}",
    "./src/hooks/**/*.{js,ts,tsx}",
    "./src/lib/**/*.{js,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        world: colors.world,
        ui: colors.ui,
        classic: colors.classic,
        semantic: colors.semantic,
      },
      fontFamily: {
        pixel: ["var(--font-press-start)", "monospace"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "pixel-xs": typography.sizes.pixelXs,
        "pixel-sm": typography.sizes.pixelSm,
        "pixel-md": typography.sizes.pixelMd,
        "body-sm": typography.sizes.bodySm,
        "body-md": typography.sizes.bodyMd,
        "body-lg": typography.sizes.bodyLg,
        "heading-sm": typography.sizes.headingSm,
        "heading-md": typography.sizes.headingMd,
        "heading-lg": typography.sizes.headingLg,
      },
      letterSpacing: {
        pixel: typography.letterSpacing.pixel,
      },
      transitionDuration: {
        micro: `${durations.micro}ms`,
        small: `${durations.small}ms`,
        medium: `${durations.medium}ms`,
        complex: `${durations.complex}ms`,
      },
      transitionTimingFunction: {
        enter: cssEasings.enter,
        exit: cssEasings.exit,
        move: cssEasings.move,
        overshoot: cssEasings.overshoot,
      },
    },
  },
  plugins: [],
};

export default config;
