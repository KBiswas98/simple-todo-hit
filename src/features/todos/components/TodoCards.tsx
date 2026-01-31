import { AnimatePresence } from 'motion/react'
import type { Todo, TodoId } from '../todos.type'
import { TodoItemCard } from './TodoItemCard'

export function TodoCards({
  todos,
  onOpen,
  onEdit,
  onToggleCompleted,
  onDelete,
}: {
  todos: Todo[]
  onOpen: (id: TodoId) => void
  onEdit: (id: TodoId) => void
  onToggleCompleted: (id: TodoId) => void
  onDelete: (id: TodoId) => void
}) {
  return (
    <AnimatePresence initial={false}>
      {todos.map((todo) => (
        <TodoItemCard
          key={todo.id}
          todo={todo}
          onOpen={onOpen}
          onEdit={onEdit}
          onToggleCompleted={onToggleCompleted}
          onDelete={onDelete}
        />
      ))}
    </AnimatePresence>
  )
}

