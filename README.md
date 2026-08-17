# Elda Corona — Pixel Portfolio

Interactive portfolio. Explore a 2D pixel-art office, walk with WASD / arrow
keys, and auto-open sections when you reach each zone.

## Stack

- Next.js 14 (App Router)
- TypeScript (strict)
- Tailwind CSS
- Framer Motion
- next-intl (EN default, ES toggle)
- HTML Canvas (no game engine)

## Quick start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000/en](http://localhost:3000/en)

- Pixel world: `/en` or `/es`
- Classic accessible view: `/en/classic` or `/es/classic`

## Theme system

All design tokens live under `src/theme/`:

| File                 | Purpose                                                        |
| -------------------- | -------------------------------------------------------------- |
| `colors.ts`          | **Source of truth** for palette (world, UI, classic, semantic) |
| `typography.ts`      | Fonts, sizes, line heights                                     |
| `spacing.ts`         | Tile size, map dimensions, gaps                                |
| `motion.ts`          | Duration scale, easing curves, Framer Motion presets           |
| `componentStyles.ts` | Reusable Tailwind class presets for UI components              |
| `cssVars.ts`         | Generates CSS custom properties from theme                     |
| `index.ts`           | Single export: `theme` object                                  |

When you change colors:

1. Edit `src/theme/colors.ts`
2. Mirror values in `src/app/globals.css` (`:root` block) — or run
   `generateThemeCssVars()` output
3. Tailwind picks them up via `tailwind.config.ts`

Color keys are exposed to Tailwind **verbatim**, so `colors.world.bgOuter` is
the class `bg-world-bgOuter`. Keep the camelCase spelling identical in both
places.

> Two constraints keep this system working. Class names declared in
> `componentStyles.ts` are only emitted if `src/theme/**` stays listed in the
> `content` globs of `tailwind.config.ts` — dropping it silently kills every
> preset. And never put `transform` utilities (`-translate-x-1/2`, `scale-*`) on
> an element animated by Framer Motion, since Motion writes an inline
> `transform` that wins; use flex centering instead.

### Reusable UI components

Generic styled components in `src/components/ui/`:

- `PixelButton` — variants: `primary`, `secondary`, `ghost`, `classic`
- `PixelLink` — same variants, renders a `next/link` (no `<button>` inside
  `<a>`)
- `PixelPanel` — bordered retro panel
- `PixelText` — variants: `title`, `subtitle`, `body`, `muted`, `label`
- `DialogBox` — RPG-style bottom dialog
- `GameModal` — full overlay panel
- `LanguageToggle` — EN / ES switch

Adjust look globally via `src/theme/componentStyles.ts`.

### Motion

Every animation pulls from one scale in `src/theme/motion.ts`, so nothing is
timed by hand. The heavier the change on screen, the longer its tier is allowed
to last.

| Tier      | Duration | Used for                            |
| --------- | -------- | ----------------------------------- |
| `micro`   | 120ms    | Hovers, taps, cursor feedback       |
| `small`   | 240ms    | Chips, zone indicator, dialog slide |
| `medium`  | 360ms    | Modals                              |
| `complex` | 600ms    | Choreographed sequences             |

Consume it as `transitions.micro` in Framer Motion, or as
`duration-micro ease-enter` in Tailwind. Easings are named by intent: `enter`
decelerates, `exit` accelerates, `move` is symmetric, `overshoot` bounces.

Reduced motion is handled in two places, because neither covers the other:
`MotionProvider` sets Framer's `reducedMotion="user"`, and a
`prefers-reduced-motion` block in `globals.css` neutralizes plain CSS
transitions and keyframes. The canvas checks `useReducedMotion()` directly to
skip the avatar glow pulse and glide.

## Interactions

| Input           | Behavior                                                                     |
| --------------- | ---------------------------------------------------------------------------- |
| WASD / arrows   | Step one tile, opens a panel on entering a zone                              |
| Click an object | Walk there, panel opens on arrival                                           |
| Click the floor | Walk there, crossing zones without opening them                              |
| Hover           | Cursor turns into a pointer, the object glows, floor tiles show a target     |
| Zone chips      | Same as clicking the object, with a shared-layout active indicator           |
| `Escape`        | Closes the open panel                                                        |
| `Tab`           | Cycles inside the open panel only, and focus returns to the trigger on close |

Routing uses breadth-first search over walkable tiles
(`src/lib/canvas/pathfinding.ts`). Clicking a destination expresses intent, so
panels stay closed while the route runs and only resolve once the avatar
arrives. While a panel is open, keyboard movement is locked so arrow keys cannot
steer the avatar behind it.

The avatar glide uses time-based exponential smoothing rather than a fixed
per-frame lerp, which would otherwise make it travel twice as fast on a 120Hz
display.

## Content & i18n

- CV data (structured): `src/data/*.ts`
- UI copy (EN/ES): `src/messages/en.json`, `src/messages/es.json`
- Never hardcode user-facing text in TSX

## World map

- Grid: 20×14 tiles @ 32px (640×448 native)
- Config: `src/lib/canvas/worldMap.ts`
- Rendering: `src/lib/canvas/drawWorld.ts`
- Hotspots auto-open panels when avatar stands on them

The canvas scales responsively: `MapCanvas` measures its frame, sizes the
backing store to `displaySize × devicePixelRatio`, and scales the drawing
context, so pixel art stays crisp at any width. The frame is capped by
`--map-max-width` and by the remaining viewport height (`--map-ui-reserve`) so
the controls stay above the fold — both are defined in `src/app/globals.css`.

| Zone       | Hotspot  | Section     |
| ---------- | -------- | ----------- |
| Entrance   | `(1,9)`  | Hero dialog |
| Coffee     | `(2,2)`  | About       |
| Whiteboard | `(15,2)` | Skills      |
| Bookshelf  | `(5,5)`  | Experience  |
| Desk       | `(15,5)` | Projects    |
| Mailbox    | `(16,8)` | Contact     |

## Avatar sprite

The avatar uses **one single PNG** — no walk-cycle sprites required.

| Asset               | Path                                                | Size     |
| ------------------- | --------------------------------------------------- | -------- |
| Idle (front-facing) | `public/assets/sprites/avatar/avatar-idle-down.png` | 32×48 px |

Movement is handled in code:

- **Smooth glide** between tiles (same sprite, no frame animation)
- **Horizontal flip** when walking left (`canvas scaleX`)
- **`prefers-reduced-motion`**: instant snap, no glide

Config lives in `src/lib/canvas/avatarConfig.ts` — adjust glide speed there.

### Exporting the sprite from Piskel

The sprite **must have a transparent background**. An opaque background renders
as a visible rectangle around the character, since the canvas draws the PNG
directly over the floor tiles.

1. Open [Piskel](https://www.piskelapp.com) and create a canvas of exactly **32
   × 48 px** (Resize → set width 32, height 48). Do not draw larger and
   downscale on export: non-integer scaling softens the pixel edges.
2. Leave the background layer **empty**. Piskel's checkerboard means transparent
   — if you filled it with a color, select that area and delete it, or
   hide/remove the layer.
3. Keep the character front-facing and bottom-aligned: the feet should touch the
   last row of pixels, because the sprite is anchored to the bottom of its tile.
4. Export → **PNG** tab → set zoom/scale to **1x** → _Download PNG_. Avoid the
   spritesheet export; a single frame is what the renderer expects.
5. Rename to `avatar-idle-down.png` and replace
   `public/assets/sprites/avatar/avatar-idle-down.png`.

To verify transparency before committing, open the PNG in Preview or any viewer
with a checkered transparency background, or run:

```bash
file public/assets/sprites/avatar/avatar-idle-down.png
# should report: PNG image data, 32 x 48, 8-bit/color RGBA
```

Only the front-facing frame is needed — no extra frames or directions.

### Tileset (optional upgrade)

Replace colored placeholder tiles with pixel art:

- `public/assets/sprites/tileset/` — floor, walls, rug (32×32)
- Free base: [Kenney Roguelike](https://kenney.nl/assets) (recolor to theme
  palette)

## Deploy (Vercel)

1. Copy env vars:

   ```bash
   cp .env.example .env.local
   ```

   Set `NEXT_PUBLIC_SITE_URL` to your production domain.

2. Build locally to verify:

   ```bash
   pnpm build
   ```

3. Deploy:
   - Connect repo to [Vercel](https://vercel.com)
   - Vercel auto-detects **pnpm** via `pnpm-lock.yaml`
   - Add `NEXT_PUBLIC_SITE_URL` in project Environment Variables

Or via CLI:

```bash
pnpm dlx vercel
```

## Project structure

```
src/
├── app/[locale]/          # Routes (world + classic)
├── components/
│   ├── ui/                # Generic themed components
│   ├── layout/            # Shared shell (SiteHeader)
│   ├── world/             # Canvas, avatar, panels
│   └── classic/           # Accessible fallback sections
├── data/                  # CV data (language-agnostic)
├── hooks/                 # Movement, collision, sizing, a11y
├── lib/canvas/            # Map + draw logic
├── messages/              # i18n copy
├── theme/                 # Design tokens & presets
└── types/
```

## Scripts

```bash
pnpm dev      # Development server
pnpm build    # Production build
pnpm start    # Start production server
pnpm lint     # ESLint
```
