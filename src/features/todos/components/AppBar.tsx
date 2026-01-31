import { Icon } from '@iconify/react'
import { TODO_ICONS } from '../todos.const'

export function AppBar({
  title,
  onBack,
}: {
  title: string
  onBack?: () => void
}) {
  return (
    <header className="todoAppBar">
      <div className="todoAppBarInner">
        {onBack ? (
          <button
            type="button"
            aria-label="Back"
            onClick={onBack}
            className="todoBackBtn"
          >
            <Icon icon={TODO_ICONS.BACK} className="todoIconMd" />
          </button>
        ) : null}

        <h1 className="todoAppBarTitle">{title}</h1>
      </div>
    </header>
  )
}

