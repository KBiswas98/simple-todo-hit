import { TodoAccordionSection } from '../components/TodoAccordionSection'
import { TodoCards } from '../components/TodoCards'
import { FilterBar } from '../components/FilterBar'
import { FloatingActionButton } from '../components/FloatingActionButton'
import { SearchBar } from '../components/SearchBar'
import { useTodos } from '../context/useTodos'
import type { TodoId, TodoStatus } from '../todos.type'
import { groupByStatus, matchesTodoQuery } from '../todos.util'

const STATUS_ORDER: TodoStatus[] = ['in_progress', 'pending', 'completed']

function filterTodosByUIState<T extends { status: TodoStatus }>(
  todos: T[],
  filter: 'all' | 'completed' | 'incomplete',
): T[] {
  switch (filter) {
    case 'completed':
      return todos.filter((t) => t.status === 'completed')
    case 'incomplete':
      return todos.filter((t) => t.status !== 'completed')
    default:
      return todos
  }
}

function visibleStatusesForFilter(filter: 'all' | 'completed' | 'incomplete'): TodoStatus[] {
  switch (filter) {
    case 'completed':
      return ['completed']
    case 'incomplete':
      return ['in_progress', 'pending']
    default:
      return STATUS_ORDER
  }
}

export function TodoListScreen() {
  const { state, dispatch } = useTodos()

  const goToAdd = () => dispatch({ type: 'ui/navigate', payload: { view: { screen: 'add' } } })
  const goToEdit = (id: TodoId) =>
    dispatch({ type: 'ui/navigate', payload: { view: { screen: 'edit', id } } })
  const toggleExpanded = (status: TodoStatus) => dispatch({ type: 'ui/toggleExpanded', payload: { status } })
  const removeTodo = (id: TodoId) => dispatch({ type: 'todos/remove', payload: { id } })
  const toggleCompleted = (id: TodoId) => dispatch({ type: 'todos/toggleCompleted', payload: { id } })

  const filteredByQuery = state.todos.filter((t) => matchesTodoQuery(t, state.query))
  const filtered = filterTodosByUIState(filteredByQuery, state.filter)
  const grouped = groupByStatus(filtered)
  const visibleStatuses = visibleStatusesForFilter(state.filter)

  return (
    <div className="todoContainer">
      <SearchBar />
      <FilterBar />

      <div className="todoListWrap">
        <div className="todoAccordions">
          {visibleStatuses.map((status) => {
            const expanded = state.expanded[status]
            const todos = grouped[status]

            return (
              <TodoAccordionSection
                key={status}
                status={status}
                count={todos.length}
                expanded={expanded}
                onToggle={toggleExpanded}
              >
                {todos.length === 0 ? (
                  <div className="todoEmpty">No tasks</div>
                ) : (
                  <TodoCards
                    todos={todos}
                    onOpen={goToEdit}
                    onEdit={goToEdit}
                    onToggleCompleted={toggleCompleted}
                    onDelete={removeTodo}
                  />
                )}
              </TodoAccordionSection>
            )
          })}
        </div>
      </div>

      <FloatingActionButton onClick={goToAdd} />
    </div>
  )
}

