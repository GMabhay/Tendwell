import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

// Modal dialog built on the native <dialog> element. showModal() gives us, for free:
// - focus moves into the dialog and is trapped there
// - the rest of the page becomes inert (hidden from screen readers and the keyboard)
// - Escape closes it, and focus returns to the button that opened it
// Rendered in a portal on <body> so no parent (like the blurred header) can affect its position.
export function Modal({ open, onClose, labelledBy, children }) {
  const dialogRef = useRef(null)
  const pressStartedOnBackdrop = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // The page behind should not scroll while the dialog is open.
  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  // A click on the dark backdrop closes the dialog. Both the press and the release must happen on the
  // backdrop, so selecting text inside the form and letting go outside it does not close it by accident.
  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onPointerDown={(event) => {
        pressStartedOnBackdrop.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (pressStartedOnBackdrop.current && event.target === event.currentTarget) onClose()
        pressStartedOnBackdrop.current = false
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(calc(100%-2rem),38rem)] overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-[28px] border-0 bg-cream p-0 text-ink shadow-soft backdrop:bg-ink/60 open:animate-dropdown-in motion-reduce:open:animate-none"
    >
      {open ? children : null}
    </dialog>,
    document.body,
  )
}
