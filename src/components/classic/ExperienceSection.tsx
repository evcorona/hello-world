'use client'

import { useTranslations } from 'next-intl'
import { componentStyles } from '@/theme'
import { ExperiencePanelContent } from '@/components/world/PanelContents'

export function ExperienceSection() {
  const t = useTranslations('sections.experience')

  return (
    <section
      id="experience"
      className={componentStyles.classicSection.wrapper}
      aria-labelledby="experience-title"
    >
      <h2
        id="experience-title"
        className={componentStyles.classicSection.title}
      >
        {t('title')}
      </h2>
      <p className={componentStyles.classicSection.subtitle}>{t('subtitle')}</p>
      <div className="max-w-3xl">
        <ExperiencePanelContent variant="classic" />
      </div>
    </section>
  )
}
