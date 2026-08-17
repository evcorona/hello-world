'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { DialogBox } from '@/components/ui/DialogBox'
import { GameModal } from '@/components/ui/GameModal'
import { useAvatarMovement } from '@/hooks/useAvatarMovement'
import { useHotspotCollision } from '@/hooks/useHotspotCollision'
import { hotspots } from '@/lib/canvas/worldMap'
import type { HotspotId } from '@/types/world'
import { HotspotNav } from './HotspotNav'
import { MapCanvas } from './MapCanvas'
import { TouchControls } from './TouchControls'
import { WorldControls } from './WorldControls'
import { ZoneIndicator } from './ZoneIndicator'
import {
  AboutPanelContent,
  ContactPanelContent,
  ExperiencePanelContent,
  HeroDialogContent,
  ProjectsPanelContent,
  SkillsPanelContent,
} from './PanelContents'

const MODAL_HOTSPOTS: HotspotId[] = [
  'coffee',
  'whiteboard',
  'bookshelf',
  'desk',
  'mailbox',
]

const MODAL_TITLE_KEYS: Record<HotspotId, string> = {
  entrance: 'hero.name',
  coffee: 'sections.about.title',
  whiteboard: 'sections.skills.title',
  bookshelf: 'sections.experience.title',
  desk: 'sections.projects.title',
  mailbox: 'sections.contact.title',
}

export function WorldView() {
  const t = useTranslations()
  const {
    tileX,
    tileY,
    facing,
    move,
    walkTo,
    goToHotspot,
    isAutoWalking,
    setInputLocked,
  } = useAvatarMovement()
  const activeHotspot = useHotspotCollision({ tileX, tileY })
  const [showIntro, setShowIntro] = useState(true)
  const [dismissedHotspot, setDismissedHotspot] = useState<HotspotId | null>(
    null,
  )
  const bottomUiRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = bottomUiRef.current
    if (!element) return undefined

    const updateReserve = () => {
      const bottomHeight = element.getBoundingClientRect().height
      const reserve =
        52 + 36 + bottomHeight + 32 + 16 + getSafeAreaInsetBottom()

      document.documentElement.style.setProperty(
        '--map-ui-reserve',
        `${Math.ceil(reserve)}px`,
      )
    }

    updateReserve()
    const observer = new ResizeObserver(updateReserve)
    observer.observe(element)
    window.addEventListener('orientationchange', updateReserve)

    return () => {
      observer.disconnect()
      window.removeEventListener('orientationchange', updateReserve)
      document.documentElement.style.removeProperty('--map-ui-reserve')
    }
  }, [])

  const hotspotLabels = Object.fromEntries(
    hotspots.map((zone) => [zone.id, t(zone.labelKey)]),
  ) as Record<HotspotId, string>

  useEffect(() => {
    setDismissedHotspot(null)
  }, [activeHotspot])

  /* Panels stay closed while a clicked route is still running: crossing a zone on the
     way somewhere else should not hijack the destination the user asked for. The check
     resolves on arrival, when `isAutoWalking` flips back to false. */
  const modalHotspot =
    !isAutoWalking &&
    activeHotspot &&
    MODAL_HOTSPOTS.includes(activeHotspot) &&
    dismissedHotspot !== activeHotspot
      ? activeHotspot
      : null

  const showHeroDialog = showIntro && !modalHotspot

  useEffect(() => {
    setInputLocked(Boolean(modalHotspot))
  }, [modalHotspot, setInputLocked])

  const handleHotspotSelect = (hotspotId: HotspotId) => {
    goToHotspot(hotspotId)
    setDismissedHotspot(null)
    setShowIntro(hotspotId === 'entrance')
  }

  const renderModalContent = (hotspot: HotspotId) => {
    switch (hotspot) {
      case 'coffee':
        return <AboutPanelContent />
      case 'whiteboard':
        return <SkillsPanelContent />
      case 'bookshelf':
        return <ExperiencePanelContent />
      case 'desk':
        return <ProjectsPanelContent />
      case 'mailbox':
        return <ContactPanelContent />
      default:
        return null
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <ZoneIndicator activeHotspot={activeHotspot} />

      <MapCanvas
        tileX={tileX}
        tileY={tileY}
        facing={facing}
        activeHotspot={activeHotspot}
        hotspotLabels={hotspotLabels}
        ariaLabel={t('controls.mapLabel')}
        onWalkTo={walkTo}
        onHotspotActivate={handleHotspotSelect}
      >
        <DialogBox
          isOpen={showHeroDialog}
          speaker={t('hero.name')}
          onClose={() => setShowIntro(false)}
          closeLabel={t('common.close')}
        >
          <HeroDialogContent />
        </DialogBox>
      </MapCanvas>

      <div
        ref={bottomUiRef}
        className="flex w-full max-w-3xl flex-col items-center gap-3"
      >
        <div className="flex w-full flex-col items-center gap-3 md:flex-row md:justify-center md:gap-8">
          <TouchControls onMove={move} />
          <WorldControls />
        </div>

        <HotspotNav
          activeHotspot={activeHotspot}
          onSelect={handleHotspotSelect}
        />
      </div>

      {modalHotspot && (
        <GameModal
          isOpen
          title={t(MODAL_TITLE_KEYS[modalHotspot])}
          onClose={() => setDismissedHotspot(modalHotspot)}
          closeLabel={t('common.close')}
        >
          {renderModalContent(modalHotspot)}
        </GameModal>
      )}
    </div>
  )
}

function getSafeAreaInsetBottom(): number {
  if (typeof window === 'undefined') return 0

  const value = getComputedStyle(document.documentElement)
    .getPropertyValue('--safe-area-inset-bottom')
    .trim()

  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 0
}
