'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { componentStyles, transitions } from '@/theme'
import { PixelButton } from './PixelButton'

interface DialogBoxProps {
  isOpen: boolean
  speaker: string
  children: React.ReactNode
  onClose?: () => void
  closeLabel?: string
}

export function DialogBox({
  isOpen,
  speaker,
  children,
  onClose,
  closeLabel,
}: DialogBoxProps) {
  const { dialogBox } = componentStyles

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={dialogBox.wrapper}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transitions.micro}
        >
          <motion.div
            className={dialogBox.panel}
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            exit={{ y: 16 }}
            transition={transitions.small}
            role="dialog"
            aria-live="polite"
            aria-label={speaker}
          >
            <div className={dialogBox.inner}>
              <p className={dialogBox.nameTag}>{speaker}</p>
              <div className={dialogBox.content}>{children}</div>
              {onClose && closeLabel && (
                <div className="mt-4 flex justify-end">
                  <PixelButton
                    variant="secondary"
                    onClick={onClose}
                  >
                    {closeLabel}
                  </PixelButton>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
