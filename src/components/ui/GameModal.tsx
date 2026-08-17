'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { componentStyles, transitions } from '@/theme'
import { useCoarsePointer } from '@/hooks/useCoarsePointer'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { PixelButton } from './PixelButton'
import { PixelText } from './PixelText'

interface GameModalProps {
  isOpen: boolean
  title: string
  onClose: () => void
  closeLabel: string
  children: React.ReactNode
}

export function GameModal({
  isOpen,
  title,
  onClose,
  closeLabel,
  children,
}: GameModalProps) {
  const panelRef = useFocusTrap<HTMLDivElement>(isOpen, onClose)
  const isCoarsePointer = useCoarsePointer()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={componentStyles.gameModal.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transitions.micro}
          onClick={isCoarsePointer ? undefined : onClose}
          role="presentation"
        >
          <motion.div
            ref={panelRef}
            className={componentStyles.gameModal.panel}
            initial={{ scale: 0.96, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0, y: 4 }}
            transition={transitions.medium}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <div className={componentStyles.gameModal.closeButton}>
              <PixelButton
                variant="ghost"
                onClick={onClose}
                aria-label={closeLabel}
              >
                ✕
              </PixelButton>
            </div>
            <PixelText
              variant="title"
              as="h2"
              className={componentStyles.gameModal.title}
            >
              {title}
            </PixelText>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
