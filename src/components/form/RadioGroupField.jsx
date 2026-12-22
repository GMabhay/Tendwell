import { useId } from 'react'
import { Controller } from 'react-hook-form'
import { FieldError, FieldHint, FieldLabel } from './FieldParts'
import { describedBy } from './utils/fieldUtils'

// Group of radio buttons connected to React Hook Form through <Controller>.
// A <fieldset> with a <legend> is what tells screen readers the buttons belong together and what the question is.
// The real radio inputs sit invisibly over their labels, and the sibling <span> draws the visible button.
export function RadioGroupField({ control, name, legend, rules, hint, options }) {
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
          <fieldset
            aria-describedby={describedBy(hintId, errorId)}
            className="m-0 grid min-w-0 content-start gap-2 border-0 p-0"
          >
            <FieldLabel as="legend" required={required}>
              {legend}
            </FieldLabel>
            <div className="grid grid-cols-2 gap-2">
              {options.map((option, index) => (
                <label key={option.value} className="relative">
                  <input
                    type="radio"
                    // Only the first radio gets the ref, so a failed submit can move focus to the group.
                    ref={index === 0 ? field.ref : undefined}
                    name={field.name}
                    value={option.value}
                    checked={field.value === option.value}
                    onChange={() => field.onChange(option.value)}
                    onBlur={field.onBlur}
                    className="peer absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0"
                  />
                  <span className="flex min-h-12 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink/28 bg-ivory px-4 text-[0.9375rem] font-semibold transition-colors duration-350 ease-soft peer-checked:border-pine peer-checked:bg-pine peer-checked:text-cream peer-hover:border-pine peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-pine">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
            {hint && <FieldHint id={hintId}>{hint}</FieldHint>}
            {error && <FieldError id={errorId}>{error}</FieldError>}
          </fieldset>
        )
      }}
    />
  )
}
