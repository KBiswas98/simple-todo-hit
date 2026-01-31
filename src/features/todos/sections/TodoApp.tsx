import { AppBar } from '../components/AppBar'
import { useTodos } from '../context/useTodos'
import { TodoFormScreen } from './TodoFormScreen'
import { TodoListScreen } from './TodoListScreen'

export function TodoApp() {
  const { state } = useTodos()

  if (state.view.screen === 'add') {
    return <TodoFormScreen mode="add" />
  }

  if (state.view.screen === 'edit') {
    return <TodoFormScreen mode="edit" id={state.view.id} />
  }

  return (
    <div className="todoRoot">
      <AppBar title="TO-DO APP" />
      <TodoListScreen />
    </div>
  )
}

