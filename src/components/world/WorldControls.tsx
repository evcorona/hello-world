'use client'

import { useTranslations } from 'next-intl'
import { componentStyles } from '@/theme'
import { cn } from '@/lib/utils'

export function WorldControls() {
  const t = useTranslations('controls')
  const { pixelChip } = componentStyles

  return (
    <div className="hidden flex-col items-center gap-1.5 text-center md:flex">
      <span className={cn(pixelChip.base, pixelChip.static)}>
        {t('moveHint')}
      </span>
      <p className="font-body text-body-sm text-ui-dialogMuted">
        {t('exploreHint')}
      </p>
    </div>
  )
}
