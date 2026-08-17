'use client'

import { useTranslations } from 'next-intl'
import { componentStyles } from '@/theme'
import { ContactPanelContent } from '@/components/world/PanelContents'

export function ContactSection() {
  const t = useTranslations('sections.contact')

  return (
    <section
      id="contact"
      className={componentStyles.classicSection.wrapper}
      aria-labelledby="contact-title"
    >
      <h2
        id="contact-title"
        className={componentStyles.classicSection.title}
      >
        {t('title')}
      </h2>
      <p className={componentStyles.classicSection.subtitle}>{t('subtitle')}</p>
      <div className="max-w-xl">
        <ContactPanelContent variant="classic" />
      </div>
    </section>
  )
}
