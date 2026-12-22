import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import arrowCream from '../../assets/svgs/arrow-cream.svg'
import { REGISTER_CONTENT, REGISTER_RULES } from '../../data/register'
import { submitRegistration } from '../../services/register'
import { Button } from '../common/Button'
import { Eyebrow } from '../common/Eyebrow'
import { CheckboxField } from '../form/CheckboxField'
import { RadioGroupField } from '../form/RadioGroupField'
import { SelectField } from '../form/SelectField'
import { TextField } from '../form/TextField'

// Registration form built with React Hook Form.
// - Validation runs when a field is left (onTouched), then again on every change once it has an error.
// - If the submit has errors, focus moves to the first invalid field and a short summary is announced.
// - noValidate turns off the browser's own pop-up bubbles, so every message looks and reads the same.
export function RegisterForm({ titleId, onDone }) {
  const [submittedName, setSubmittedName] = useState(null)
  const successHeadingRef = useRef(null)

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, submitCount },
  } = useForm({
    defaultValues: REGISTER_CONTENT.defaultValues,
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })

  // After a successful submit, move focus to the thank-you heading so screen reader users hear it.
  useEffect(() => {
    if (submittedName) successHeadingRef.current?.focus()
  }, [submittedName])

  const onSubmit = async (values) => {
    // Shows the submitted values in the browser console. Remove this line before going live.
    console.log('Registration submitted:', values)

    try {
      await submitRegistration(values)
      setSubmittedName(values.firstName.trim())
    } catch {
      setError('root.server', { type: 'server', message: REGISTER_CONTENT.serverError })
    }
  }

  const errorCount = Object.keys(errors).filter((key) => key !== 'root').length
  const serverError = errors.root?.server?.message

  if (submittedName) {
    const { success } = REGISTER_CONTENT
    return (
      <div className="grid justify-items-start gap-4 p-[clamp(1.25rem,4vw,2.25rem)]">
        <h2
          id={titleId}
          ref={successHeadingRef}
          tabIndex={-1}
          className="m-0 pr-12 text-[clamp(1.625rem,1.35rem+1.1vw,2.125rem)] leading-[1.15] tracking-[-0.02em] focus:outline-none"
        >
          {success.title(submittedName)}
        </h2>
        <p role="status" className="m-0 text-ink-muted">
          {success.text}
        </p>
        <Button variant="pine" size="md" onClick={onDone}>
          {success.close}
        </Button>
      </div>
    )
  }

  const { eyebrow, title, intro, requiredNote, submit, submitting } = REGISTER_CONTENT

  return (
    <form
      noValidate
      aria-labelledby={titleId}
      onSubmit={isSubmitting ? (event) => event.preventDefault() : handleSubmit(onSubmit)}
      className="grid gap-5 p-[clamp(1.25rem,4vw,2.25rem)]"
    >
      <div className="grid justify-items-start gap-3 pr-12">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2
          id={titleId}
          className="m-0 text-[clamp(1.625rem,1.35rem+1.1vw,2.125rem)] leading-[1.15] tracking-[-0.02em]"
        >
          {title}
        </h2>
        <p className="m-0 text-ink-muted">{intro}</p>
        <p className="m-0 text-[0.875rem] text-ink-muted">{requiredNote}</p>
      </div>

      <div className="grid gap-5 min-[520px]:grid-cols-2">
        <TextField
          control={control}
          name="firstName"
          label="First name"
          rules={REGISTER_RULES.firstName}
          autoComplete="given-name"
        />
        <TextField
          control={control}
          name="lastName"
          label="Last name"
          rules={REGISTER_RULES.lastName}
          autoComplete="family-name"
        />
      </div>

      <TextField
        control={control}
        name="email"
        label="Email address"
        type="email"
        rules={REGISTER_RULES.email}
        autoComplete="email"
        placeholder="you@example.org"
      />

      <TextField
        control={control}
        name="phone"
        label="Phone number"
        type="tel"
        rules={REGISTER_RULES.phone}
        autoComplete="tel"
        inputMode="tel"
        hint="Optional, unless you ask us to call you."
      />

      <SelectField
        control={control}
        name="interest"
        label="How would you like to help?"
        rules={REGISTER_RULES.interest}
        options={REGISTER_CONTENT.interests}
      />

      <RadioGroupField
        control={control}
        name="contactMethod"
        legend="How should we contact you?"
        rules={REGISTER_RULES.contactMethod}
        options={REGISTER_CONTENT.contactMethods}
      />

      <TextField
        control={control}
        name="message"
        label="Anything you would like us to know?"
        rules={REGISTER_RULES.message}
        multiline
        rows={3}
        maxLength={300}
        hint="Optional. Up to 300 characters."
      />

      <div className="grid gap-4">
        <CheckboxField
          control={control}
          name="updates"
          label="Send me The Current, the monthly letter from the river."
        />
        <CheckboxField
          control={control}
          name="consent"
          label="I agree to the Tendwell privacy policy and terms of use."
          rules={REGISTER_RULES.consent}
        />
      </div>

      {/* Spoken once after a failed submit. The text stays out of the way until there is something to say. */}
      <p role="status" className={errorCount > 0 && submitCount > 0 ? 'm-0 font-semibold text-clay' : 'sr-only'}>
        {errorCount > 0 && submitCount > 0
          ? `Your registration was not sent. Fix the ${errorCount} ${errorCount === 1 ? 'field' : 'fields'} marked with an error, then try again.`
          : ''}
      </p>

      {serverError && (
        <p role="alert" className="m-0 font-semibold text-clay">
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        variant="pine"
        size="lg"
        aria-disabled={isSubmitting || undefined}
        className="w-full aria-disabled:cursor-wait aria-disabled:opacity-70"
      >
        <span>{isSubmitting ? submitting : submit}</span>
        {!isSubmitting && (
          <img
            src={arrowCream}
            alt=""
            width="20"
            height="20"
            className="size-[1.25em] transition-transform duration-200 ease-out group-hover:translate-x-1"
          />
        )}
      </Button>
    </form>
  )
}
