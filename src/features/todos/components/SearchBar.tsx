import { Icon } from '@iconify/react'
import type { ChangeEvent } from 'react'
import { useTodos } from '../context/useTodos'
import { TODO_ICONS } from '../todos.const'

export function SearchBar() {
  const { state, dispatch } = useTodos()
  const handleQueryChange = (e: ChangeEvent<HTMLInputElement>) =>
    dispatch({ type: 'ui/setQuery', payload: { query: e.target.value } })

  return (
    <div className="todoSearchWrap">
      <label className="todoSearchLabel">
        <span className="todoSearchIcon">
          <Icon icon={TODO_ICONS.SEARCH} className="todoIconSm" />
        </span>
        <input
          value={state.query}
          onChange={handleQueryChange}
          placeholder="Search To-Do"
          className="todoSearchInput"
        />
      </label>
    </div>
  )
}

