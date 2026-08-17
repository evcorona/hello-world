import { AVATAR_SPRITE } from './avatarConfig'
import { drawFurnitureItem, drawZoneMarker } from './drawFurniture'
import {
  drawFloorTile,
  drawRugTile,
  drawWallTile,
  getTileType,
} from './drawTiles'
import {
  furnitureItems,
  MAP_COLS,
  MAP_ROWS,
  TILE_SIZE,
  tileMap,
} from './worldMap'
import type { HotspotId } from '@/types/world'

export function drawTileMap(ctx: CanvasRenderingContext2D): void {
  for (let row = 0; row < MAP_ROWS; row += 1)
    for (let col = 0; col < MAP_COLS; col += 1) {
      const tile = tileMap[row][col]
      const x = col * TILE_SIZE
      const y = row * TILE_SIZE
      const type = getTileType(tile)

      if (type === 'wall') {
        drawWallTile(ctx, x, y, col, row, tileMap)
        continue
      }

      if (type === 'rug') {
        drawRugTile(ctx, x, y, col, row)
        continue
      }

      drawFloorTile(ctx, x, y, col, row)
    }

  drawDecorations(ctx)

  for (const item of furnitureItems) {
    if (item.type === 'plant' || item.type === 'lamp') continue
    drawFurnitureItem(ctx, item.type, item.x, item.y, item.w, item.h)
  }
}

function drawDecorations(ctx: CanvasRenderingContext2D): void {
  drawPlant(ctx, 17 * TILE_SIZE, 7 * TILE_SIZE)
  drawPlant(ctx, 3 * TILE_SIZE, 7 * TILE_SIZE)
  drawWallLamp(ctx, 10 * TILE_SIZE, 1 * TILE_SIZE)
}

function drawPlant(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.fillStyle = '#6B5344'
  ctx.fillRect(x + 10, y + 20, 12, 10)
  ctx.fillStyle = '#4A7C72'
  ctx.fillRect(x + 8, y + 8, 16, 14)
  ctx.fillStyle = '#3A6359'
  ctx.fillRect(x + 12, y + 4, 8, 8)
}

function drawWallLamp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
): void {
  ctx.fillStyle = '#5C5348'
  ctx.fillRect(x + 14, y + 8, 4, 8)
  ctx.fillStyle = '#FFD97D'
  ctx.fillRect(x + 10, y + 16, 12, 8)
  ctx.fillStyle = 'rgba(255, 217, 125, 0.2)'
  ctx.fillRect(x + 4, y + 24, 24, 16)
}

export type HotspotVisualState = 'idle' | 'hovered' | 'active'

const GLOW_BY_STATE: Record<
  HotspotVisualState,
  { base: number; pulse: number; width: number }
> = {
  idle: { base: 0.12, pulse: 0.06, width: 1 },
  hovered: { base: 0.45, pulse: 0.1, width: 2 },
  active: { base: 0.35, pulse: 0.25, width: 2 },
}

export function drawHotspotGlow(
  ctx: CanvasRenderingContext2D,
  zone: { x: number; y: number; width: number; height: number },
  pulse: number,
  state: HotspotVisualState,
): void {
  const x = zone.x * TILE_SIZE
  const y = zone.y * TILE_SIZE
  const w = zone.width * TILE_SIZE
  const h = zone.height * TILE_SIZE
  const glow = GLOW_BY_STATE[state]
  const alpha = glow.base + pulse * glow.pulse

  ctx.strokeStyle = `rgba(124, 176, 154, ${alpha})`
  ctx.lineWidth = glow.width
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2)

  if (state !== 'idle') {
    ctx.fillStyle = `rgba(124, 176, 154, ${alpha * 0.2})`
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4)
  }
}

export function drawHotspotLabels(
  ctx: CanvasRenderingContext2D,
  labels: Record<HotspotId, string>,
  highlighted: Set<HotspotId>,
  pulse: number,
  zones: Array<{
    id: HotspotId
    x: number
    y: number
    width: number
    height: number
  }>,
): void {
  for (const zone of zones)
    drawZoneMarker(
      ctx,
      zone.x,
      zone.y,
      zone.width,
      zone.height,
      labels[zone.id],
      highlighted.has(zone.id),
      pulse,
    )
}

/** Confirms the click target on plain floor, where there is no object to glow. */
export function drawTileTarget(
  ctx: CanvasRenderingContext2D,
  tile: { x: number; y: number },
  pulse: number,
): void {
  const x = tile.x * TILE_SIZE
  const y = tile.y * TILE_SIZE
  const inset = 6

  ctx.strokeStyle = `rgba(255, 217, 125, ${0.3 + pulse * 0.25})`
  ctx.lineWidth = 1
  ctx.strokeRect(
    x + inset,
    y + inset,
    TILE_SIZE - inset * 2,
    TILE_SIZE - inset * 2,
  )
}

interface DrawAvatarOptions {
  flipX?: boolean
}

export function drawAvatarSprite(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement | null,
  tileX: number,
  tileY: number,
  options: DrawAvatarOptions = {},
): void {
  const pixelX = tileX * TILE_SIZE
  const pixelY = tileY * TILE_SIZE
  const { width: spriteW, height: spriteH, bottomPadding } = AVATAR_SPRITE

  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)'
  ctx.beginPath()
  ctx.ellipse(
    pixelX + TILE_SIZE / 2,
    pixelY + TILE_SIZE - 2,
    10,
    4,
    0,
    0,
    Math.PI * 2,
  )
  ctx.fill()

  if (image?.complete && image.naturalWidth > 0) {
    ctx.imageSmoothingEnabled = false
    const drawY = pixelY + TILE_SIZE - spriteH + bottomPadding

    if (options.flipX) {
      ctx.save()
      ctx.translate(pixelX + spriteW, drawY)
      ctx.scale(-1, 1)
      ctx.drawImage(image, 0, 0, spriteW, spriteH)
      ctx.restore()
      return
    }

    ctx.drawImage(image, pixelX, drawY, spriteW, spriteH)
    return
  }

  ctx.fillStyle = '#5C4F3D'
  ctx.fillRect(pixelX + 8, pixelY, 16, 20)
  ctx.fillStyle = '#D4A574'
  ctx.fillRect(pixelX + 10, pixelY + 4, 12, 8)
}

/**
 * Frame-rate independent smoothing. A fixed per-frame lerp would make the avatar
 * travel twice as fast on a 120Hz display as on a 60Hz one, so the interpolation
 * factor is derived from elapsed time instead.
 */
export function glideToward(
  current: number,
  target: number,
  deltaMs: number,
  timeConstantMs: number,
  snapThreshold: number,
): number {
  const delta = target - current
  if (Math.abs(delta) <= snapThreshold) return target
  const factor = 1 - Math.exp(-deltaMs / timeConstantMs)
  return current + delta * factor
}
