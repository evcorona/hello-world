'use client'

import { useTranslations } from 'next-intl'
import { componentStyles } from '@/theme'
import { AboutPanelContent } from '@/components/world/PanelContents'

export function AboutSection() {
  const t = useTranslations('sections.about')

  return (
    <section
      id="about"
      className={componentStyles.classicSection.wrapper}
      aria-labelledby="about-title"
    >
      <h2
        id="about-title"
        className={componentStyles.classicSection.title}
      >
        {t('title')}
      </h2>
      <div className="max-w-3xl font-body text-classic-text space-y-3">
        <AboutPanelContent variant="classic" />
      </div>
    </section>
  )
}
