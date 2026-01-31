import { PWAUpdatePrompt } from './components/PWAUpdatePrompt'
import { TodoApp, TodosProvider } from './features/todos'

export default function App() {
  return (
    <TodosProvider>
      <TodoApp />
      <PWAUpdatePrompt />
    </TodosProvider>
  )
}
