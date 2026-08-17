const DEFAULT_SITE_URL = 'https://eldacorona.dev'

function normalizeSiteUrl(value: string): string {
  const trimmed = value.trim().replace(/\/+$/, '')

  if (!trimmed) return DEFAULT_SITE_URL

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://'))
    return trimmed

  return `https://${trimmed}`
}

function resolveSiteUrl(): string {
  const publicSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (publicSiteUrl) return normalizeSiteUrl(publicSiteUrl)

  const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (vercelProductionUrl) return normalizeSiteUrl(vercelProductionUrl)

  const vercelUrl = process.env.VERCEL_URL?.trim()
  if (vercelUrl) return normalizeSiteUrl(vercelUrl)

  return DEFAULT_SITE_URL
}

export const siteConfig = {
  name: 'Elda Veronica Corona',
  url: resolveSiteUrl(),
  twitterHandle: '@eldacorona',
}
