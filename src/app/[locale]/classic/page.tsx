import { setRequestLocale } from 'next-intl/server'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { HeroSection } from '@/components/classic/HeroSection'
import { AboutSection } from '@/components/classic/AboutSection'
import { ExperienceSection } from '@/components/classic/ExperienceSection'
import { ProjectsSection } from '@/components/classic/ProjectsSection'
import { SkillsSection } from '@/components/classic/SkillsSection'
import { ContactSection } from '@/components/classic/ContactSection'

export default async function ClassicPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="min-h-screen bg-classic-bg">
      <SiteHeader
        locale={locale}
        variant="classic"
      />
      <main className="container mx-auto max-w-4xl px-4 md:px-8">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </div>
  )
}
