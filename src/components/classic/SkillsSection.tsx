'use client'

import { useTranslations } from 'next-intl'
import { componentStyles } from '@/theme'
import { SkillsPanelContent } from '@/components/world/PanelContents'

export function SkillsSection() {
  const t = useTranslations('sections.skills')

  return (
    <section
      id="skills"
      className={componentStyles.classicSection.wrapper}
      aria-labelledby="skills-title"
    >
      <h2
        id="skills-title"
        className={componentStyles.classicSection.title}
      >
        {t('title')}
      </h2>
      <p className={componentStyles.classicSection.subtitle}>{t('subtitle')}</p>
      <SkillsPanelContent variant="classic" />
    </section>
  )
}
