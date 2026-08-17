import { componentStyles } from '@/theme'
import { cn } from '@/lib/utils'

type PixelPanelPadding = keyof typeof componentStyles.pixelPanel.padding

interface PixelPanelProps {
  children: React.ReactNode
  className?: string
  padding?: PixelPanelPadding
}

export function PixelPanel({
  children,
  className,
  padding = 'md',
}: PixelPanelProps) {
  return (
    <div
      className={cn(
        componentStyles.pixelPanel.base,
        componentStyles.pixelPanel.padding[padding],
        className,
      )}
    >
      {children}
    </div>
  )
}
