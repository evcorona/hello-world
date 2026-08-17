import { colors } from './colors'

export const componentStyles = {
  pixelButton: {
    base: [
      'inline-flex items-center justify-center',
      'font-pixel text-pixel-sm uppercase tracking-pixel',
      'border-[3px] border-solid',
      'px-4 py-2',
      'transition-colors duration-micro ease-enter',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:pointer-events-none',
    ].join(' '),
    variants: {
      primary: [
        'bg-ui-dialogAccent text-world-bgOuter border-ui-dialogBorder',
        'hover:bg-classic-accentHover',
        'focus-visible:ring-ui-dialogAccent',
      ].join(' '),
      secondary: [
        'bg-ui-dialogBg text-ui-dialogText border-ui-dialogBorder',
        'hover:bg-world-wallDark',
        'focus-visible:ring-ui-dialogBorder',
      ].join(' '),
      ghost: [
        'bg-transparent text-ui-dialogAccent border-transparent',
        'hover:text-ui-dialogTitle hover:border-ui-dialogBorder',
        'focus-visible:ring-ui-dialogAccent',
      ].join(' '),
      classic: [
        'bg-classic-surface text-classic-text border-classic-border',
        'hover:border-classic-accent hover:text-classic-accent',
        'focus-visible:ring-classic-accent',
      ].join(' '),
    },
  },
  siteHeader: {
    base: 'flex items-center justify-between gap-3 px-4 py-3 md:px-8',
    variants: {
      world: 'border-b border-ui-dialogBorder/20',
      classic: 'border-b border-classic-border bg-classic-surface',
    },
    brand: {
      world:
        'font-pixel text-pixel-xs text-ui-dialogTitle hover:text-ui-dialogAccent transition-colors',
      classic:
        'font-pixel text-pixel-xs text-classic-text hover:text-classic-accent transition-colors',
    },
  },
  pixelPanel: {
    base: [
      'border-[3px] border-solid border-ui-dialogBorder',
      'bg-ui-dialogBg/95 backdrop-blur-sm',
      'text-ui-dialogText',
      'shadow-[4px_4px_0_0_rgba(0,0,0,0.35)]',
    ].join(' '),
    padding: {
      sm: 'p-3',
      md: 'p-4',
      lg: 'p-6',
    },
  },
  pixelText: {
    title:
      'font-pixel text-pixel-sm md:text-pixel-md text-ui-dialogTitle leading-tight',
    subtitle: 'font-body text-body-md text-ui-dialogAccent font-semibold',
    body: 'font-body text-body-md text-ui-dialogText leading-normal',
    muted: 'font-body text-body-sm text-ui-dialogMuted leading-relaxed',
    label:
      'font-pixel text-pixel-xs text-ui-dialogAccent uppercase tracking-pixel',
  },
  dialogBox: {
    /* Sits inside the map frame like an RPG textbox so the controls below stay visible.
       Positioning avoids transform utilities because Framer Motion owns `transform`. */
    wrapper: 'absolute inset-x-0 bottom-0 z-30 flex justify-center p-2 md:p-4',
    panel: 'w-full max-w-2xl max-h-[42%] md:max-h-none',
    inner: [
      'border-[3px] border-solid border-ui-dialogBorder',
      'bg-ui-dialogBg/95 backdrop-blur-sm',
      'p-4 md:p-5',
      'max-h-[38vh] overflow-y-auto md:max-h-none md:overflow-visible',
      'shadow-[6px_6px_0_0_rgba(0,0,0,0.4)]',
    ].join(' '),
    nameTag: 'font-pixel text-pixel-xs text-ui-dialogTitle mb-2',
    content: 'font-body text-body-md text-ui-dialogText leading-relaxed',
  },
  gameModal: {
    overlay:
      'fixed inset-0 z-40 bg-ui-overlay flex items-end justify-center p-4 pb-[calc(1rem+var(--safe-area-inset-bottom))] md:items-center md:pb-4',
    panel: [
      'relative w-full max-w-lg max-h-[85vh] overflow-y-auto',
      'border-[3px] border-solid border-ui-dialogBorder',
      'bg-ui-dialogBg shadow-[8px_8px_0_0_rgba(0,0,0,0.45)]',
      'p-5 md:p-6',
    ].join(' '),
    title: 'font-pixel text-pixel-sm text-ui-dialogTitle mb-4 pr-12',
    /* Sized for a comfortable touch target rather than the glyph alone. */
    closeButton:
      'absolute top-2 right-2 [&>button]:min-h-11 [&>button]:min-w-11',
  },
  classicSection: {
    wrapper: 'py-12 md:py-16 border-b border-classic-border last:border-b-0',
    title: 'font-body text-heading-lg font-bold text-classic-text mb-2',
    subtitle: 'font-body text-body-md text-classic-textMuted mb-6',
  },
  classicPanel: {
    base: 'border border-classic-border bg-classic-surface rounded-lg shadow-sm',
    padding: {
      sm: 'p-3',
      md: 'p-4',
      lg: 'p-6',
    },
  },
  classicText: {
    title: 'font-body text-heading-sm font-bold text-classic-text',
    subtitle: 'font-body text-body-md font-semibold text-classic-accent',
    body: 'font-body text-body-md text-classic-text leading-relaxed',
    muted: 'font-body text-body-sm text-classic-textMuted leading-relaxed',
    label:
      'font-body text-body-sm font-medium text-classic-accent uppercase tracking-wide',
  },
  pixelChip: {
    base: [
      'font-pixel text-pixel-xs text-ui-dialogTitle',
      'bg-ui-dialogBg/90 border-[2px] border-ui-dialogBorder',
      'px-2 py-1',
    ].join(' '),
    static: 'pointer-events-none select-none',
    interactive: [
      'cursor-pointer transition-colors duration-micro ease-enter',
      'hover:border-ui-dialogAccent hover:text-ui-dialogAccent',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-dialogAccent',
    ].join(' '),
    active: 'border-ui-dialogTitle text-ui-dialogTitle bg-ui-dialogAccent/20',
  },
} as const

export const canvasColors = {
  wall: colors.world.wallDark,
  wallInner: colors.world.wallLight,
  floorA: colors.world.floorWood,
  floorB: colors.world.floorWoodLight,
  rug: colors.world.rugTeal,
  rugDark: colors.world.rugTealDark,
  furniture: colors.world.accentWarm,
  furnitureDark: '#A06840',
} as const

export type ComponentStyles = typeof componentStyles
