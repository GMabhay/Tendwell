import { useId } from 'react'
import { Controller } from 'react-hook-form'
import { FieldError, FieldHint, FieldLabel } from './FieldParts'
import { controlClasses, describedBy } from './utils/fieldUtils'

// Text input or textarea connected to React Hook Form through <Controller>.
// Pass the validation `rules` here (required, pattern, validate, ...). Fields with a `required` rule get
// aria-required and a visible asterisk automatically.
export function TextField({
  control,
  name,
  label,
  rules,
  hint,
  type = 'text',
  multiline = false,
  rows = 4,
  ...inputProps
}) {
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
        const Control = multiline ? 'textarea' : 'input'

        return (
          <div className="grid content-start gap-2">
            <FieldLabel htmlFor={id} required={required}>
              {label}
            </FieldLabel>
            <Control
              {...inputProps}
              ref={field.ref}
              id={id}
              name={field.name}
              value={field.value ?? ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              type={multiline ? undefined : type}
              rows={multiline ? rows : undefined}
              aria-required={required || undefined}
              aria-invalid={error ? true : undefined}
              aria-describedby={describedBy(hintId, errorId)}
              className={`${controlClasses(Boolean(error))} ${multiline ? 'resize-y' : ''}`}
            />
            {hint && <FieldHint id={hintId}>{hint}</FieldHint>}
            {error && <FieldError id={errorId}>{error}</FieldError>}
          </div>
        )
      }}
    />
  )
}
