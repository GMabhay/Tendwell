import { useId } from 'react'
import { Controller } from 'react-hook-form'
import chevronInk from '../../assets/svgs/chevron-ink.svg'
import { FieldError, FieldHint, FieldLabel } from './FieldParts'
import { controlClasses, describedBy } from './utils/fieldUtils'

// Native <select> connected to React Hook Form through <Controller>. A native select is the most
// accessible choice: every browser, phone and screen reader already knows how to use it.
export function SelectField({
  control,
  name,
  label,
  rules,
  hint,
  options,
  placeholder = 'Choose one',
  ...selectProps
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

        return (
          <div className="grid content-start gap-2">
            <FieldLabel htmlFor={id} required={required}>
              {label}
            </FieldLabel>
            <div className="relative">
              <select
                {...selectProps}
                ref={field.ref}
                id={id}
                name={field.name}
                value={field.value ?? ''}
                onChange={field.onChange}
                onBlur={field.onBlur}
                aria-required={required || undefined}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy(hintId, errorId)}
                className={`${controlClasses(Boolean(error))} cursor-pointer appearance-none pr-12`}
              >
                <option value="">{placeholder}</option>
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <img
                src={chevronInk}
                alt=""
                width="16"
                height="16"
                className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
              />
            </div>
            {hint && <FieldHint id={hintId}>{hint}</FieldHint>}
            {error && <FieldError id={errorId}>{error}</FieldError>}
          </div>
        )
      }}
    />
  )
}
