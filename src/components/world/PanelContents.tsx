'use client'

import { useTranslations } from 'next-intl'
import { experience } from '@/data/experience'
import { projects } from '@/data/projects'
import { skills } from '@/data/skills'
import { profile } from '@/data/profile'
import { componentStyles } from '@/theme'
import { cn } from '@/lib/utils'
import { PixelText } from '@/components/ui/PixelText'
import { PixelPanel } from '@/components/ui/PixelPanel'

export type ContentVariant = 'world' | 'classic'

interface ContentProps {
  variant?: ContentVariant
}

function resolveExperienceKey(id: string): string {
  return id === 'neo-educate' ? 'neoEducate' : id
}

function getTagStyles(variant: ContentVariant) {
  return variant === 'classic'
    ? 'font-body text-body-sm bg-classic-accent/15 text-classic-text px-2 py-0.5 rounded'
    : 'font-body text-body-sm bg-world-rugTeal/30 text-ui-dialogText px-2 py-0.5'
}

function getSkillTagStyles(variant: ContentVariant) {
  return variant === 'classic'
    ? 'font-body text-body-sm bg-classic-accent/10 text-classic-text px-2 py-0.5 rounded'
    : 'font-body text-body-sm bg-ui-dialogAccent/20 text-ui-dialogText px-2 py-0.5'
}

function getDividerStyles(variant: ContentVariant) {
  return variant === 'classic'
    ? 'border-classic-border'
    : 'border-ui-dialogBorder/40'
}

function getLinkStyles(variant: ContentVariant) {
  return variant === 'classic'
    ? 'text-classic-accent hover:underline font-medium'
    : 'text-ui-dialogTitle hover:underline'
}

function getLabelStyles(variant: ContentVariant) {
  return variant === 'classic' ? 'text-classic-accent' : 'text-ui-dialogAccent'
}

function ContentText({
  variant,
  type,
  as,
  className,
  children,
}: {
  variant: ContentVariant
  type: keyof typeof componentStyles.pixelText
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3'
  className?: string
  children: React.ReactNode
}) {
  if (variant === 'world')
    return (
      <PixelText
        variant={type}
        as={as}
        className={className}
      >
        {children}
      </PixelText>
    )

  const Tag = as ?? 'p'
  const styles = componentStyles.classicText
  const variantKey = type === 'subtitle' ? 'subtitle' : type
  return (
    <Tag className={cn(styles[variantKey as keyof typeof styles], className)}>
      {children}
    </Tag>
  )
}

function ContentPanel({
  variant,
  children,
  className,
}: {
  variant: ContentVariant
  children: React.ReactNode
  className?: string
}) {
  if (variant === 'world')
    return (
      <PixelPanel
        padding="sm"
        className={className}
      >
        {children}
      </PixelPanel>
    )

  return (
    <div
      className={cn(
        componentStyles.classicPanel.base,
        componentStyles.classicPanel.padding.sm,
        className,
      )}
    >
      {children}
    </div>
  )
}

export function AboutPanelContent({ variant = 'world' }: ContentProps) {
  const t = useTranslations('sections.about')

  return (
    <div className="space-y-3">
      <ContentText
        variant={variant}
        type="body"
      >
        {t('bio')}
      </ContentText>
      <ContentText
        variant={variant}
        type="body"
      >
        {t('highlights')}
      </ContentText>
      <ContentText
        variant={variant}
        type="muted"
      >
        {t('languages')}
      </ContentText>
    </div>
  )
}

export function ExperiencePanelContent({ variant = 'world' }: ContentProps) {
  const t = useTranslations('experience')

  return (
    <ul className="space-y-4">
      {experience.map((entry) => {
        const key = resolveExperienceKey(entry.id)
        return (
          <li
            key={entry.id}
            className={cn(
              'border-b pb-4 last:border-0',
              getDividerStyles(variant),
            )}
          >
            <ContentText
              variant={variant}
              type="subtitle"
              as="h3"
            >
              {t(`${key}.role`)}
            </ContentText>
            <ContentText
              variant={variant}
              type="label"
              className="mt-1"
            >
              {t(`${key}.company`)} · {entry.period}
            </ContentText>
            <ContentText
              variant={variant}
              type="muted"
              className="mt-2"
            >
              {t(`${key}.summary`)}
            </ContentText>
            <div className="mt-2 flex flex-wrap gap-1">
              {entry.stack.map((tech) => (
                <span
                  key={tech}
                  className={getTagStyles(variant)}
                >
                  {tech}
                </span>
              ))}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function ProjectsPanelContent({ variant = 'world' }: ContentProps) {
  const t = useTranslations('projects')

  return (
    <ul className="grid gap-3">
      {projects.map((project) => (
        <li key={project.id}>
          <ContentPanel variant={variant}>
            <ContentText
              variant={variant}
              type="subtitle"
              as="h3"
            >
              {t(`${project.titleKey}.title`)}
            </ContentText>
            <ContentText
              variant={variant}
              type="muted"
              className="mt-2"
            >
              {t(`${project.descriptionKey}.description`)}
            </ContentText>
            <div className="mt-2 flex flex-wrap gap-1">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className={getTagStyles(variant)}
                >
                  {tech}
                </span>
              ))}
            </div>
          </ContentPanel>
        </li>
      ))}
    </ul>
  )
}

export function SkillsPanelContent({ variant = 'world' }: ContentProps) {
  const t = useTranslations('skills')

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {skills.map((category) => (
        <ContentPanel
          key={category.id}
          variant={variant}
        >
          <ContentText
            variant={variant}
            type="label"
            className="mb-2"
          >
            {t(category.labelKey)}
          </ContentText>
          <ul className="flex flex-wrap gap-1">
            {category.items.map((item) => (
              <li
                key={item}
                className={getSkillTagStyles(variant)}
              >
                {item}
              </li>
            ))}
          </ul>
        </ContentPanel>
      ))}
    </div>
  )
}

export function ContactPanelContent({ variant = 'world' }: ContentProps) {
  const t = useTranslations('sections.contact')

  return (
    <div className="space-y-3">
      <ContentText
        variant={variant}
        type="body"
      >
        {t('message')}
      </ContentText>
      <ul className="space-y-2 font-body text-body-md">
        <li>
          <span className={getLabelStyles(variant)}>{t('emailLabel')}: </span>
          <a
            href={`mailto:${profile.email}`}
            className={getLinkStyles(variant)}
          >
            {profile.email}
          </a>
        </li>
        <li>
          <span className={getLabelStyles(variant)}>
            {t('linkedinLabel')}:{' '}
          </span>
          <a
            href={profile.linkedin}
            className={getLinkStyles(variant)}
            target="_blank"
            rel="noreferrer"
          >
            {profile.linkedin.replace('https://', '')}
          </a>
        </li>
        <li>
          <span className={getLabelStyles(variant)}>{t('githubLabel')}: </span>
          <a
            href={profile.github}
            className={getLinkStyles(variant)}
            target="_blank"
            rel="noreferrer"
          >
            {profile.github.replace('https://', '')}
          </a>
        </li>
      </ul>
    </div>
  )
}

export function HeroDialogContent({ variant = 'world' }: ContentProps) {
  const t = useTranslations('hero')

  return (
    <div className="space-y-2">
      <ContentText
        variant={variant}
        type="subtitle"
      >
        {t('role')}
      </ContentText>
      <ContentText
        variant={variant}
        type="body"
      >
        {t('greeting')}
      </ContentText>
      <ContentText
        variant={variant}
        type="muted"
      >
        {t('cta')}
      </ContentText>
    </div>
  )
}
