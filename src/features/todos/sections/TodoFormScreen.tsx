import { Icon } from '@iconify/react'
import { type ChangeEvent, type FormEvent, useMemo, useState } from 'react'
import { AppBar } from '../components/AppBar'
import { Select } from '../components/Select'
import { useTodos } from '../context/useTodos'
import { TODO_ICONS, TODO_STATUS_DOT_CLASS, TODO_STATUS_LABEL } from '../todos.const'
import type { TodoId, TodoStatus } from '../todos.type'

export function TodoFormScreen(props: { mode: 'add' } | { mode: 'edit'; id: TodoId }) {
  const { state, dispatch } = useTodos()
  const goToList = () => dispatch({ type: 'ui/navigate', payload: { view: { screen: 'list' } } })

  const editing =
    props.mode === 'edit' ? state.todos.find((t) => t.id === props.id) ?? null : null

  const [title, setTitle] = useState<string>(() => editing?.title ?? '')
  const [description, setDescription] = useState<string>(() => editing?.description ?? '')
  const [status, setStatus] = useState<TodoStatus>(() => editing?.status ?? 'pending')

  const canSubmit = title.trim().length > 0

  const headerTitle = props.mode === 'add' ? 'Add Task' : 'Edit Task'
  const submitLabel = props.mode === 'add' ? 'ADD' : 'Update'

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)
  const handleDescriptionChange = (e: ChangeEvent<HTMLTextAreaElement>) =>
    setDescription(e.target.value)

  const statusOptions = useMemo(
    () => [
      { value: 'pending', label: TODO_STATUS_LABEL.pending, dotClassName: TODO_STATUS_DOT_CLASS.pending },
      {
        value: 'in_progress',
        label: TODO_STATUS_LABEL.in_progress,
        dotClassName: TODO_STATUS_DOT_CLASS.in_progress,
      },
      {
        value: 'completed',
        label: TODO_STATUS_LABEL.completed,
        dotClassName: TODO_STATUS_DOT_CLASS.completed,
      },
    ],
    [],
  )

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!canSubmit) return

    if (props.mode === 'add') {
      dispatch({ type: 'todos/add', payload: { title, description } })
      return
    }

    if (!editing) {
      goToList()
      return
    }

    dispatch({
      type: 'todos/update',
      payload: { id: editing.id, title, description, status },
    })
  }

  const handleRemove = () => {
    if (props.mode === 'edit' && editing) {
      dispatch({ type: 'todos/remove', payload: { id: editing.id } })
      goToList()
    }
  }

  return (
    <div className="todoFormRoot">
      <AppBar title={headerTitle} onBack={goToList} />

      <div className="todoFormContainer">
        <form className="todoForm" onSubmit={handleSubmit}>
          <div className="todoFormFields">
            <input
              value={title}
              onChange={handleTitleChange}
              placeholder="Enter the title"
              className="todoInput"
            />

            <textarea
              value={description}
              onChange={handleDescriptionChange}
              placeholder="Enter the description"
              className="todoTextarea"
            />
          </div>

          {props.mode === 'edit' ? (
            <div className="todoStatusSelectWrap">
              <Select
                value={status}
                onChange={(next) => setStatus(next as TodoStatus)}
                options={statusOptions}
              />
            </div>
          ) : null}


          <div className="todoFormActions">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {props.mode === 'edit' ? (
                <button
                  type="button"
                  onClick={handleRemove}
                  className="todoActionTrashBtn"
                  aria-label="Delete todo"
                >
                  <Icon icon={TODO_ICONS.TRASH} className="todoIconSm" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={goToList}
                className="todoBtn todoBtnSecondary"
              >
                Cancel
              </button>
            </div>
            <button
              type="submit"
              disabled={!canSubmit}
              className="todoBtn todoBtnPrimary"
            >
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

