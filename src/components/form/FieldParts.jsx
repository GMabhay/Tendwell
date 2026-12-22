// Small pieces every field uses: the label, a hint under the field, and the error message.

export function FieldLabel({ as: Tag = 'label', required, children, ...props }) {
  return (
    <Tag className="text-[0.9375rem] font-semibold" {...props}>
      {children}
      {required && (
        <span aria-hidden="true" className="ml-0.5 text-clay">
          *
        </span>
      )}
    </Tag>
  )
}

export function FieldHint({ id, children }) {
  return (
    <p id={id} className="m-0 text-[0.875rem] leading-[1.45] text-ink-muted">
      {children}
    </p>
  )
}

// Linked to the field with aria-describedby, so a screen reader reads it when the field is focused.
export function FieldError({ id, children }) {
  return (
    <p id={id} className="m-0 text-[0.875rem] leading-[1.45] font-semibold text-clay">
      <span className="sr-only">Error: </span>
      {children}
    </p>
  )
}
