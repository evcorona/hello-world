'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { hotspots } from '@/lib/canvas/worldMap'
import { componentStyles, transitions } from '@/theme'
import { cn } from '@/lib/utils'
import type { HotspotId } from '@/types/world'

interface HotspotNavProps {
  activeHotspot: HotspotId | null
  onSelect: (hotspotId: HotspotId) => void
}

export function HotspotNav({ activeHotspot, onSelect }: HotspotNavProps) {
  const t = useTranslations()
  const { pixelChip } = componentStyles

  return (
    <nav
      aria-label={t('controls.zoneNav')}
      className="w-full max-w-3xl px-1"
    >
      <ul
        className={cn(
          'flex gap-2',
          'overflow-x-auto pb-1 snap-x snap-mandatory',
          '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden',
          'md:flex-wrap md:justify-center md:overflow-visible md:snap-none',
        )}
      >
        {hotspots.map((zone) => {
          const isActive = activeHotspot === zone.id
          return (
            <li
              key={zone.id}
              className="shrink-0 snap-start"
            >
              <motion.button
                type="button"
                onClick={() => onSelect(zone.id)}
                aria-current={isActive ? 'true' : undefined}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={transitions.press}
                className={cn(
                  pixelChip.base,
                  pixelChip.interactive,
                  'relative min-h-11 px-3',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeZoneIndicator"
                    transition={transitions.indicator}
                    className="absolute inset-0 border-[2px] border-ui-dialogTitle bg-ui-dialogAccent/25"
                  />
                )}
                <span
                  className={cn(
                    'relative z-10 whitespace-nowrap',
                    isActive && 'text-ui-dialogTitle',
                  )}
                >
                  {t(zone.labelKey)}
                </span>
              </motion.button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
