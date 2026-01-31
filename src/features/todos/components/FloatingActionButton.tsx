import { Icon } from '@iconify/react'
import { TODO_ICONS } from '../todos.const'

export function FloatingActionButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Add new todo"
      className="todoFab"
    >
      <Icon icon={TODO_ICONS.PLUS} className="todoIconLg" />
    </button>
  )
}

