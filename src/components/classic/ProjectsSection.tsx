'use client'

import { useTranslations } from 'next-intl'
import { componentStyles } from '@/theme'
import { ProjectsPanelContent } from '@/components/world/PanelContents'

export function ProjectsSection() {
  const t = useTranslations('sections.projects')

  return (
    <section
      id="projects"
      className={componentStyles.classicSection.wrapper}
      aria-labelledby="projects-title"
    >
      <h2
        id="projects-title"
        className={componentStyles.classicSection.title}
      >
        {t('title')}
      </h2>
      <p className={componentStyles.classicSection.subtitle}>{t('subtitle')}</p>
      <ProjectsPanelContent variant="classic" />
    </section>
  )
}
