import { spacing } from '@/theme'
import type { HotspotId, HotspotZone } from '@/types/world'

export const MAP_COLS = spacing.mapCols
export const MAP_ROWS = spacing.mapRows
export const TILE_SIZE = spacing.tileSize
export const MAP_WIDTH = MAP_COLS * TILE_SIZE
export const MAP_HEIGHT = MAP_ROWS * TILE_SIZE

export const SPAWN_POSITION = { x: 10, y: 8 }

export type FurnitureType = HotspotId | 'plant' | 'lamp'

export interface FurnitureItem {
  id: HotspotId | 'plant' | 'lamp'
  type: FurnitureType
  x: number
  y: number
  w: number
  h: number
  labelKey: string
}

export const hotspots: HotspotZone[] = [
  {
    id: 'coffee',
    x: 2,
    y: 2,
    width: 2,
    height: 2,
    labelKey: 'hotspots.coffee',
  },
  {
    id: 'whiteboard',
    x: 15,
    y: 2,
    width: 3,
    height: 2,
    labelKey: 'hotspots.whiteboard',
  },
  {
    id: 'bookshelf',
    x: 4,
    y: 5,
    width: 2,
    height: 2,
    labelKey: 'hotspots.bookshelf',
  },
  { id: 'desk', x: 14, y: 5, width: 3, height: 2, labelKey: 'hotspots.desk' },
  {
    id: 'entrance',
    x: 2,
    y: 9,
    width: 2,
    height: 2,
    labelKey: 'hotspots.entrance',
  },
  {
    id: 'mailbox',
    x: 15,
    y: 9,
    width: 2,
    height: 2,
    labelKey: 'hotspots.mailbox',
  },
]

export const furnitureItems: FurnitureItem[] = hotspots.map((zone) => ({
  id: zone.id,
  type: zone.id,
  x: zone.x,
  y: zone.y,
  w: zone.width,
  h: zone.height,
  labelKey: zone.labelKey,
}))

const WALL = 1

export const tileMap: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
]

export function isWalkable(tileX: number, tileY: number): boolean {
  if (tileX < 0 || tileY < 0 || tileX >= MAP_COLS || tileY >= MAP_ROWS)
    return false

  const tile = tileMap[tileY]?.[tileX]
  return tile !== WALL
}

export function getHotspotAt(tileX: number, tileY: number): HotspotZone | null {
  return (
    hotspots.find(
      (zone) =>
        tileX >= zone.x &&
        tileX < zone.x + zone.width &&
        tileY >= zone.y &&
        tileY < zone.y + zone.height,
    ) ?? null
  )
}

export function getHotspotCenter(zone: HotspotZone): { x: number; y: number } {
  return {
    x: zone.x + Math.floor(zone.width / 2),
    y: zone.y + Math.floor(zone.height / 2),
  }
}

export function getHotspotById(id: HotspotId): HotspotZone | undefined {
  return hotspots.find((zone) => zone.id === id)
}
