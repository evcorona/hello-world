'use client'

import { useCallback, useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { AVATAR_PACE } from '@/lib/canvas/avatarConfig'
import { componentStyles } from '@/theme'
import { cn } from '@/lib/utils'
import type { Direction } from '@/types/world'

interface TouchControlsProps {
  onMove: (direction: Direction) => void
}

const DIRECTIONS: Array<{ dir: Direction; className: string }> = [
  { dir: 'up', className: 'col-start-2 row-start-1' },
  { dir: 'left', className: 'col-start-1 row-start-2' },
  { dir: 'down', className: 'col-start-2 row-start-3' },
  { dir: 'right', className: 'col-start-3 row-start-2' },
]

function DirectionGlyph({ direction }: { direction: Direction }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-7 w-7 fill-current"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {direction === 'up' && (
        <>
          <rect
            x="7"
            y="2"
            width="2"
            height="2"
          />
          <rect
            x="6"
            y="4"
            width="4"
            height="2"
          />
          <rect
            x="5"
            y="6"
            width="6"
            height="2"
          />
          <rect
            x="7"
            y="8"
            width="2"
            height="6"
          />
        </>
      )}
      {direction === 'down' && (
        <>
          <rect
            x="7"
            y="2"
            width="2"
            height="6"
          />
          <rect
            x="5"
            y="8"
            width="6"
            height="2"
          />
          <rect
            x="6"
            y="10"
            width="4"
            height="2"
          />
          <rect
            x="7"
            y="12"
            width="2"
            height="2"
          />
        </>
      )}
      {direction === 'left' && (
        <>
          <rect
            x="2"
            y="7"
            width="2"
            height="2"
          />
          <rect
            x="4"
            y="6"
            width="2"
            height="4"
          />
          <rect
            x="6"
            y="5"
            width="2"
            height="6"
          />
          <rect
            x="8"
            y="7"
            width="6"
            height="2"
          />
        </>
      )}
      {direction === 'right' && (
        <>
          <rect
            x="2"
            y="7"
            width="6"
            height="2"
          />
          <rect
            x="8"
            y="5"
            width="2"
            height="6"
          />
          <rect
            x="10"
            y="6"
            width="2"
            height="4"
          />
          <rect
            x="12"
            y="7"
            width="2"
            height="2"
          />
        </>
      )}
    </svg>
  )
}

export function TouchControls({ onMove }: TouchControlsProps) {
  const t = useTranslations('controls')
  const { pixelChip } = componentStyles
  const repeatRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stopRepeat = useCallback(() => {
    if (repeatRef.current) clearInterval(repeatRef.current)
    repeatRef.current = null
  }, [])

  const startRepeat = useCallback(
    (direction: Direction) => {
      stopRepeat()
      onMove(direction)
      repeatRef.current = setInterval(
        () => onMove(direction),
        AVATAR_PACE.keyRepeatMs,
      )
    },
    [onMove, stopRepeat],
  )

  useEffect(() => stopRepeat, [stopRepeat])

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-2 md:hidden">
      <div
        className="grid grid-cols-[repeat(3,3.5rem)] grid-rows-[repeat(3,3.5rem)] gap-1.5"
        role="group"
        aria-label={t('touchPadLabel')}
      >
        {DIRECTIONS.map(({ dir, className }) => (
          <button
            key={dir}
            type="button"
            aria-label={t(`directions.${dir}`)}
            onPointerDown={(event) => {
              event.preventDefault()
              event.currentTarget.setPointerCapture(event.pointerId)
              startRepeat(dir)
            }}
            onPointerUp={stopRepeat}
            onPointerCancel={stopRepeat}
            onLostPointerCapture={stopRepeat}
            className={cn(
              pixelChip.base,
              pixelChip.interactive,
              'flex h-full w-full items-center justify-center text-ui-dialogTitle select-none touch-manipulation',
              'active:bg-ui-dialogAccent/30 active:border-ui-dialogTitle',
              className,
            )}
          >
            <DirectionGlyph direction={dir} />
          </button>
        ))}
      </div>
      <div className="flex flex-col items-center gap-1 text-center">
        <span className={cn(pixelChip.base, pixelChip.static)}>
          {t('touchMoveHint')}
        </span>
        <p className="font-body text-body-sm text-ui-dialogMuted">
          {t('touchExploreHint')}
        </p>
      </div>
    </div>
  )
}
