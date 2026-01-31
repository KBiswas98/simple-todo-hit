import { type ReactNode, useCallback, useMemo, useState } from 'react'
import { TODOS_STORAGE_KEY } from '../todos.const'
import type { TodoFilter, TodoView, TodosState, TodosAction } from '../todos.type'
import { TodosContext } from './todos.context'
import { makeInitialState, todosReducer } from './todos.reducer'

function isValidFilter(value: unknown): value is TodoFilter {
  return value === 'all' || value === 'completed' || value === 'incomplete'
}

function isValidView(value: unknown): value is TodoView {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  return (
    v.screen === 'list' ||
    v.screen === 'add' ||
    (v.screen === 'edit' && typeof v.id === 'string')
  )
}

function loadStateFromStorage(): TodosState | null {
  try {
    const raw = localStorage.getItem(TODOS_STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !Array.isArray(parsed.todos) ||
      typeof parsed.query !== 'string' ||
      !isValidFilter(parsed.filter) ||
      !isValidView(parsed.view) ||
      typeof parsed.expanded?.pending !== 'boolean' ||
      typeof parsed.expanded?.in_progress !== 'boolean' ||
      typeof parsed.expanded?.completed !== 'boolean'
    ) {
      return null
    }

    return {
      ...makeInitialState(),
      todos: parsed.todos,
      filter: parsed.filter,
      expanded: parsed.expanded,
      view: { screen: 'list' },
      query: '',
    }
  } catch {
    return null
  }
}

export function TodosProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(() => loadStateFromStorage() ?? makeInitialState())

  const dispatch = useCallback((action: TodosAction) => {
    setState((prev) => {
      const next = todosReducer(prev, action)
      try {
        localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }, [])

  const value = useMemo(() => ({ state, dispatch }), [state, dispatch])

  return <TodosContext.Provider value={value}>{children}</TodosContext.Provider>
}

