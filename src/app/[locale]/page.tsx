import { setRequestLocale } from 'next-intl/server'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { WorldView } from '@/components/world/WorldView'

export default async function WorldPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="flex min-h-screen flex-col bg-world-bgOuter">
      <SiteHeader
        locale={locale}
        variant="world"
      />
      <main className="flex flex-1 flex-col justify-center px-4 py-4">
        <WorldView />
      </main>
    </div>
  )
}
