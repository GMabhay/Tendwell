import { useId } from 'react'
import { Controller } from 'react-hook-form'
import { FieldError, FieldHint } from './FieldParts'
import { describedBy } from './utils/fieldUtils'

// Single checkbox connected to React Hook Form through <Controller>.
// The whole label text is clickable. The stored value is true or false.
export function CheckboxField({ control, name, label, rules, hint }) {
  const id = useId()
  const required = Boolean(rules?.required)

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => {
        const error = fieldState.error?.message
        const hintId = hint ? `${id}-hint` : undefined
        const errorId = error ? `${id}-error` : undefined

        return (
          <div className="grid content-start gap-2">
            <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
              <input
                ref={field.ref}
                id={id}
                type="checkbox"
                name={field.name}
                checked={Boolean(field.value)}
                onChange={(event) => field.onChange(event.target.checked)}
                onBlur={field.onBlur}
                aria-required={required || undefined}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy(hintId, errorId)}
                className="mt-0.5 size-6 shrink-0 cursor-pointer accent-pine focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-pine"
              />
              <span className="text-[0.9375rem] leading-[1.5]">
                {label}
                {required && (
                  <span aria-hidden="true" className="ml-0.5 text-clay">
                    *
                  </span>
                )}
              </span>
            </label>
            {hint && <FieldHint id={hintId}>{hint}</FieldHint>}
            {error && <FieldError id={errorId}>{error}</FieldError>}
          </div>
        )
      }}
    />
  )
}
