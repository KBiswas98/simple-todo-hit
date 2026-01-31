import type { MouseEvent } from 'react'
import { useTodos } from '../context/useTodos'

type Filter = 'all' | 'completed' | 'incomplete'

const FILTER_ITEMS: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'incomplete', label: 'Incomplete' },
  { id: 'completed', label: 'Completed' },
]

export function FilterBar() {
  const { state, dispatch } = useTodos()

  const handleFilterClick = (e: MouseEvent<HTMLButtonElement>) => {
    const filter = e.currentTarget.dataset.filter as Filter | undefined
    if (!filter) return
    dispatch({ type: 'ui/setFilter', payload: { filter } })
  }

  return (
    <div className="todoFilterWrap">
      <div className="todoFilterGroup">
        {FILTER_ITEMS.map((item) => {
          const active = state.filter === item.id
          return (
            <button
              key={item.id}
              type="button"
              data-filter={item.id}
              onClick={handleFilterClick}
              className={`todoFilterBtn ${active ? 'todoFilterBtn--active' : ''}`}
              aria-pressed={active}
            >
              {item.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

