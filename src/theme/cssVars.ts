import { colors } from './colors'
import { typography } from './typography'
import { spacing } from './spacing'

function flattenColors(
  prefix: string,
  group: Record<string, string>,
): string[] {
  return Object.entries(group).map(
    ([key, value]) => `--${prefix}-${kebabCase(key)}: ${value};`,
  )
}

function kebabCase(value: string): string {
  return value.replace(/([A-Z])/g, '-$1').toLowerCase()
}

export function generateThemeCssVars(): string {
  const lines = [
    ...flattenColors('world', colors.world),
    ...flattenColors('ui', colors.ui),
    ...flattenColors('classic', colors.classic),
    ...flattenColors('semantic', colors.semantic),
    `--font-pixel: ${typography.fonts.pixel};`,
    `--font-body: ${typography.fonts.body};`,
    `--tile-size: ${spacing.tileSize}px;`,
    `--map-max-width: ${spacing.maxMapWidth}px;`,
  ]

  return `:root {\n  ${lines.join('\n  ')}\n}`
}
