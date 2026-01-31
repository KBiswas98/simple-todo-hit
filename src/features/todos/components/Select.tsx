import { Icon } from '@iconify/react'
import { useMemo, useState } from 'react'
import { TODO_ICONS } from '../todos.const'

export type DropdownOption = {
  value: string
  label: string
  dotClassName?: string
}

export function Select({
  value,
  onChange,
  options,
  disabled,
}: {
  value: string
  onChange: (value: string) => void
  options: Array<DropdownOption>
  disabled?: boolean
}) {
  const selected = useMemo(
    () => options.find((o) => o.value === value) ?? options[0],
    [options, value],
  )

  const [open, setOpen] = useState(false)

  return (
    <div className="todoSelectRow">
      <div
        className="todoSelectTrigger"
        onClick={() => !disabled && setOpen(!open)}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
            e.preventDefault()
            setOpen(!open)
          }
        }}
        tabIndex={disabled ? -1 : 0}
      >
        <div className="todoSelectTriggerContent">
          <div className={`todoSelectOptionDot todoStatusDot ${selected?.dotClassName ?? ''}`} />
          <div>{selected?.label ?? ''}</div>
        </div>
        <div className="todoSelectCaret">
          <Icon icon={open ? TODO_ICONS.CHEVRON_UP : TODO_ICONS.CHEVRON_DOWN} className="todoIconSm" />
        </div>
      </div>

      {open && (
        <div className="todoSelectMenu">
          {options.map((opt) => {
            const isSelected = opt.value === value
            return (
              <div
                key={opt.value}
                onClick={() => {
                  onChange(opt.value)
                  setOpen(false)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onChange(opt.value)
                    setOpen(false)
                  }
                }}
                className={`todoSelectOption ${isSelected ? 'todoSelectOption--selected' : ''}`}
              >
                <div className={`todoSelectOptionDot todoStatusDot ${opt.dotClassName ?? ''}`} />
                <div className="todoSelectOptionLabel">{opt.label}</div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
