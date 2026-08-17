import { componentStyles } from '@/theme'
import { cn } from '@/lib/utils'

type PixelTextVariant = keyof typeof componentStyles.pixelText

interface PixelTextProps {
  variant?: PixelTextVariant
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3'
  className?: string
  children: React.ReactNode
}

export function PixelText({
  variant = 'body',
  as: Tag = 'p',
  className,
  children,
}: PixelTextProps) {
  return (
    <Tag className={cn(componentStyles.pixelText[variant], className)}>
      {children}
    </Tag>
  )
}
