import { getTranslations } from 'next-intl/server'
import { componentStyles } from '@/theme'
import { profileMeta } from '@/data/profile'

export async function HeroSection() {
  const t = await getTranslations('hero')
  const tProfile = await getTranslations('profile')

  return (
    <section
      id="hero"
      className={componentStyles.classicSection.wrapper}
    >
      <p className="font-body text-body-md text-classic-accent font-semibold">
        {t('role')}
      </p>
      <h1 className={componentStyles.classicSection.title}>
        {profileMeta.name}
      </h1>
      <p className="font-body text-body-lg text-classic-text max-w-2xl">
        {t('greeting')}
      </p>
      <p className="font-body text-body-md text-classic-textMuted mt-2">
        {tProfile('location')}
      </p>
    </section>
  )
}
