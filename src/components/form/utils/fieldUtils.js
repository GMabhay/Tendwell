// Shared by every form field component.

// Builds the aria-describedby value from the ids that exist (hint text and error text).
export const describedBy = (...ids) => ids.filter(Boolean).join(' ') || undefined

// Text input, textarea and select share one look. The border turns clay red when the field has an error.
export const controlClasses = (hasError) =>
  `min-h-13 w-full rounded-[18px] border-[1.5px] bg-ivory px-[1.125rem] py-3 text-[1.0625rem] leading-[1.4] text-ink transition-colors duration-350 ease-soft placeholder:text-[#5c6e67] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-pine ${
    hasError ? 'border-clay' : 'border-ink/28 hover:border-pine'
  }`
