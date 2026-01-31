import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { TodoStatus } from '../todos.type'
import { AccordionHeader } from './AccordionHeader'

export function TodoAccordionSection({
  status,
  count,
  expanded,
  onToggle,
  children,
}: {
  status: TodoStatus
  count: number
  expanded: boolean
  onToggle: (status: TodoStatus) => void
  children: ReactNode
}) {
  return (
    <div>
      <AccordionHeader status={status} count={count} expanded={expanded} onToggle={onToggle} />

      <AnimatePresence initial={true}>
        {expanded ? (
          <motion.div
            key={`${status}-panel`}
            className="todoPanel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

