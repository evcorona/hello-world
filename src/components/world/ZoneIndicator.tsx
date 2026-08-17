'use client'

import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { getHotspotById } from '@/lib/canvas/worldMap'
import { transitions } from '@/theme'
import type { HotspotId } from '@/types/world'

interface ZoneIndicatorProps {
  activeHotspot: HotspotId | null
}

export function ZoneIndicator({ activeHotspot }: ZoneIndicatorProps) {
  const t = useTranslations()
  const zone = activeHotspot ? getHotspotById(activeHotspot) : undefined

  return (
    <div
      className="flex h-9 items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        {zone && (
          <motion.div
            key={zone.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={transitions.micro}
            className="flex items-center gap-2 border-[2px] border-ui-dialogBorder bg-ui-dialogBg/90 px-3 py-1.5"
          >
            <span className="font-pixel text-pixel-xs text-ui-dialogAccent">
              ▶
            </span>
            <span className="font-body text-body-sm font-semibold text-ui-dialogTitle">
              {t('controls.currentZone', { zone: t(zone.labelKey) })}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
