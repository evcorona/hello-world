'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AVATAR_GLIDE, AVATAR_SPRITE } from '@/lib/canvas/avatarConfig'
import {
  drawAvatarSprite,
  drawHotspotGlow,
  drawHotspotLabels,
  drawTileMap,
  drawTileTarget,
  glideToward,
  type HotspotVisualState,
} from '@/lib/canvas/drawWorld'
import {
  getHotspotAt,
  hotspots,
  isWalkable,
  MAP_COLS,
  MAP_ROWS,
  MAP_WIDTH,
  TILE_SIZE,
} from '@/lib/canvas/worldMap'
import { useElementSize } from '@/hooks/useElementSize'
import { useCoarsePointer } from '@/hooks/useCoarsePointer'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'
import type { AvatarFacing, HotspotId, TilePosition } from '@/types/world'

interface MapCanvasProps {
  tileX: number
  tileY: number
  facing: AvatarFacing
  activeHotspot: HotspotId | null
  hotspotLabels: Record<HotspotId, string>
  ariaLabel: string
  onWalkTo: (tile: TilePosition) => void
  onHotspotActivate: (hotspotId: HotspotId) => void
  children?: React.ReactNode
}

export function MapCanvas({
  tileX,
  tileY,
  facing,
  activeHotspot,
  hotspotLabels,
  ariaLabel,
  onWalkTo,
  onHotspotActivate,
  children,
}: MapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const avatarRef = useRef<HTMLImageElement | null>(null)
  const displayRef = useRef({ x: tileX, y: tileY })
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null)
  const [hoveredTile, setHoveredTile] = useState<TilePosition | null>(null)
  const reducedMotion = useReducedMotion()
  const isCoarsePointer = useCoarsePointer()
  const { ref: frameRef, size } = useElementSize<HTMLDivElement>()

  /* The render loop reads live values from refs so pointer moves and avatar steps
     never tear down and rebuild the requestAnimationFrame loop. */
  const sceneRef = useRef({
    tileX,
    tileY,
    facing,
    activeHotspot,
    hotspotLabels,
    hoveredTile,
  })
  sceneRef.current = {
    tileX,
    tileY,
    facing,
    activeHotspot,
    hotspotLabels,
    hoveredTile,
  }

  const hoveredHotspot = hoveredTile
    ? getHotspotAt(hoveredTile.x, hoveredTile.y)
    : null
  const isPointerActionable = hoveredTile
    ? Boolean(hoveredHotspot) || isWalkable(hoveredTile.x, hoveredTile.y)
    : false

  useEffect(() => {
    const image = new Image()
    image.src = AVATAR_SPRITE.path
    avatarRef.current = image
  }, [])

  const toTile = useCallback(
    (clientX: number, clientY: number): TilePosition | null => {
      const canvas = canvasRef.current
      if (!canvas) return null

      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0) return null

      const scale = MAP_WIDTH / rect.width
      const x = Math.floor(((clientX - rect.left) * scale) / TILE_SIZE)
      const y = Math.floor(((clientY - rect.top) * scale) / TILE_SIZE)

      if (x < 0 || y < 0 || x >= MAP_COLS || y >= MAP_ROWS) return null
      return { x, y }
    },
    [],
  )

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      const tile = toTile(event.clientX, event.clientY)

      setHoveredTile((current) => {
        if (current?.x === tile?.x && current?.y === tile?.y) return current
        return tile
      })
    },
    [toTile],
  )

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      pointerStartRef.current = { x: event.clientX, y: event.clientY }
      const tile = toTile(event.clientX, event.clientY)
      if (tile) setHoveredTile(tile)
    },
    [toTile],
  )

  const handlePointerUp = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      const start = pointerStartRef.current
      pointerStartRef.current = null
      if (!start) return

      const deltaX = event.clientX - start.x
      const deltaY = event.clientY - start.y
      if (deltaX * deltaX + deltaY * deltaY > 144) return

      const tile = toTile(event.clientX, event.clientY)
      if (!tile) return

      const zone = getHotspotAt(tile.x, tile.y)
      if (zone) {
        onHotspotActivate(zone.id)
        return
      }

      if (isWalkable(tile.x, tile.y)) onWalkTo(tile)
    },
    [toTile, onWalkTo, onHotspotActivate],
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || size.width === 0) return undefined

    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.round(size.width * dpr)
    canvas.height = Math.round(size.height * dpr)

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const scale = canvas.width / MAP_WIDTH
    let frameId = 0
    let lastTime = performance.now()

    const render = (now: number) => {
      const deltaMs = Math.min(now - lastTime, 100)
      lastTime = now

      const scene = sceneRef.current

      if (reducedMotion) displayRef.current = { x: scene.tileX, y: scene.tileY }
      else
        displayRef.current = {
          x: glideToward(
            displayRef.current.x,
            scene.tileX,
            deltaMs,
            AVATAR_GLIDE.timeConstantMs,
            AVATAR_GLIDE.snapThreshold,
          ),
          y: glideToward(
            displayRef.current.y,
            scene.tileY,
            deltaMs,
            AVATAR_GLIDE.timeConstantMs,
            AVATAR_GLIDE.snapThreshold,
          ),
        }

      const pulse = reducedMotion ? 0.5 : (Math.sin(now / 400) + 1) / 2
      const hovered = scene.hoveredTile
        ? getHotspotAt(scene.hoveredTile.x, scene.hoveredTile.y)
        : null

      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      ctx.imageSmoothingEnabled = false

      drawTileMap(ctx)

      for (const zone of hotspots) {
        let state: HotspotVisualState = 'idle'
        if (zone.id === scene.activeHotspot) state = 'active'
        else if (zone.id === hovered?.id) state = 'hovered'

        drawHotspotGlow(ctx, zone, pulse, state)
      }

      const highlighted = new Set<HotspotId>()
      if (scene.activeHotspot) highlighted.add(scene.activeHotspot)
      if (hovered) highlighted.add(hovered.id)

      if (!isCoarsePointer)
        drawHotspotLabels(
          ctx,
          scene.hotspotLabels,
          highlighted,
          pulse,
          hotspots,
        )

      if (
        scene.hoveredTile &&
        !hovered &&
        isWalkable(scene.hoveredTile.x, scene.hoveredTile.y)
      )
        drawTileTarget(ctx, scene.hoveredTile, pulse)

      drawAvatarSprite(
        ctx,
        avatarRef.current,
        displayRef.current.x,
        displayRef.current.y,
        {
          flipX: scene.facing === 'left',
        },
      )

      frameId = window.requestAnimationFrame(render)
    }

    frameId = window.requestAnimationFrame(render)
    return () => window.cancelAnimationFrame(frameId)
  }, [size, reducedMotion, isCoarsePointer])

  return (
    <div
      ref={frameRef}
      className="map-frame relative mx-auto border-[3px] border-ui-dialogBorder/30 shadow-[6px_6px_0_0_rgba(0,0,0,0.45)]"
    >
      <canvas
        ref={canvasRef}
        className={cn(
          'map-canvas',
          isPointerActionable ? 'cursor-pointer' : 'cursor-default',
        )}
        role="img"
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => setHoveredTile(null)}
      />
      {children}
    </div>
  )
}
