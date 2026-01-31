import { Icon } from '@iconify/react'
import { TODO_ICONS, TODO_STATUS_LABEL } from '../todos.const'
import type { TodoStatus } from '../todos.type'

export function AccordionHeader({
  status,
  count,
  expanded,
  onToggle,
}: {
  status: TodoStatus
  count: number
  expanded: boolean
  onToggle: (status: TodoStatus) => void
}) {
  const label = `${TODO_STATUS_LABEL[status]} (${count})`
  const handleToggle = () => onToggle(status)

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="todoAccordionHeader"
      aria-expanded={expanded}
    >
      <span className="todoAccordionHeaderText">{label}</span>
      <Icon
        icon={expanded ? TODO_ICONS.CHEVRON_UP : TODO_ICONS.CHEVRON_DOWN}
        className="todoIconSm"
      />
    </button>
  )
}

