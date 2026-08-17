import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { PixelLink } from '@/components/ui/PixelLink'
import { profileMeta } from '@/data/profile'
import { componentStyles } from '@/theme'
import { cn } from '@/lib/utils'

export type SiteHeaderVariant = 'world' | 'classic'

interface SiteHeaderProps {
  locale: string
  variant?: SiteHeaderVariant
}

export async function SiteHeader({
  locale,
  variant = 'world',
}: SiteHeaderProps) {
  const t = await getTranslations('nav')
  const { siteHeader } = componentStyles
  const isWorld = variant === 'world'

  return (
    <header className={cn(siteHeader.base, siteHeader.variants[variant])}>
      <Link
        href={`/${locale}`}
        className={siteHeader.brand[variant]}
      >
        {profileMeta.shortName}
      </Link>

      <nav
        className="flex items-center gap-2"
        aria-label={t('mainNav')}
      >
        <LanguageToggle variant={variant} />
        <PixelLink
          href={isWorld ? `/${locale}/classic` : `/${locale}`}
          variant={isWorld ? 'secondary' : 'classic'}
          className="whitespace-nowrap"
        >
          <span className="md:hidden">
            {isWorld ? t('classicViewShort') : t('worldViewShort')}
          </span>
          <span className="hidden md:inline">
            {isWorld ? t('classicView') : t('worldView')}
          </span>
        </PixelLink>
      </nav>
    </header>
  )
}
