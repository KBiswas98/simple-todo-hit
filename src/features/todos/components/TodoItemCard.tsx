import { Icon } from '@iconify/react'
import { motion } from 'motion/react'
import type { MouseEvent } from 'react'
import { TODO_ICONS, TODO_STATUS_DOT_CLASS, TODO_STATUS_LABEL } from '../todos.const'
import type { Todo, TodoId } from '../todos.type'
import { formatTodoDate, initialBadgeLetter } from '../todos.util'

export function TodoItemCard({
  todo,
  onOpen,
  onEdit,
  onToggleCompleted,
  onDelete,
}: {
  todo: Todo
  onOpen?: (id: TodoId) => void
  onEdit: (id: TodoId) => void
  onToggleCompleted: (id: TodoId) => void
  onDelete: (id: TodoId) => void
}) {
  const isCompleted = todo.status === 'completed'
  const id = todo.id

  const handleOpen = () => onOpen?.(id)
  const handleToggleCompleted = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    onToggleCompleted(id)
  }
  const handleEdit = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    onEdit(id)
  }
  const handleDelete = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    onDelete(id)
  }

  return (
    <motion.button
      type="button"
      onClick={handleOpen}
      className="todoCard"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.18, ease: 'easeInOut' }}
    >
      <div className="todoBadge">
        {initialBadgeLetter(todo.title)}
      </div>

      <div className="todoContent">
        <div className="todoTopRow">
          <div className="todoContent">
            <div className={`todoTitleText ${isCompleted ? 'todoTitleText--completed' : ''}`}>
              {todo.title}
            </div>
          </div>

          <div className="todoStatus">
            <span className={`todoStatusDot ${TODO_STATUS_DOT_CLASS[todo.status]}`} />
            <span>{TODO_STATUS_LABEL[todo.status]}</span>
          </div>
        </div>

        <div className={`todoDescription ${isCompleted ? 'todoDescription--completed' : ''}`}>
          {todo.description}
        </div>
        <div className="todoDate">{formatTodoDate(todo.createdAt)}</div>
      </div>

      <div className="todoActions">
        <button
          type="button"
          onClick={handleToggleCompleted}
          className="todoActionBtn"
          aria-label={isCompleted ? 'Mark as not completed' : 'Mark as completed'}
        >
          <Icon icon={TODO_ICONS.CHECK} className="todoIconSm" />
        </button>
        <button
          type="button"
          onClick={handleEdit}
          className="todoActionBtn"
          aria-label="Edit todo"
        >
          <Icon icon={TODO_ICONS.EDIT} className="todoIconSm" />
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="todoActionBtn"
          aria-label="Delete todo"
          style={{ color: 'red' }}
        >
          <Icon icon={TODO_ICONS.TRASH} className="todoIconSm" />
        </button>
      </div>
    </motion.button>
  )
}

